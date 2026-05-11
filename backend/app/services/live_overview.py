from __future__ import annotations

import asyncio
from collections import Counter
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from typing import Any

from bs4 import BeautifulSoup
import feedparser
import httpx


CAMARA_EVENTS_URL = "https://dadosabertos.camara.leg.br/api/v2/eventos?ordem=DESC&ordenarPor=dataHoraInicio&itens=8"
SENADO_RSS_URL = "https://www12.senado.leg.br/noticias/rss"
STJ_RSS_URL = "https://res.stj.jus.br/hrestp-c-portalp/RSS.xml"
AGENCIA_BRASIL_POLITICA_RSS_URL = "https://agenciabrasil.ebc.com.br/rss/politica/feed.xml"
G1_POLITICA_RSS_URL = "https://g1.globo.com/rss/g1/politica/"
FOLHA_PODER_RSS_URL = "https://feeds.folha.uol.com.br/poder/rss091.xml"
PODER360_RSS_URL = "https://www.poder360.com.br/feed/"
JOVEM_PAN_POLITICA_RSS_URL = "https://jovempan.com.br/noticias/politica/feed"
ESTADAO_POLITICA_RSS_URL = "https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/politica/?body=%7B%22layout%22:%22google-news%22%7D"
VEJA_RSS_URL = "https://veja.abril.com.br/feed/"
CARTACAPITAL_RSS_URL = "https://www.cartacapital.com.br/feed/"
UOL_NOTICIAS_RSS_URL = "https://rss.uol.com.br/feed/noticias.xml"
REVISTA_OESTE_RSS_URL = "https://revistaoeste.com/feed/"
GAZETA_REPUBLICA_RSS_URL = "https://www.gazetadopovo.com.br/feed/rss/republica.xml"
CNN_POLITICA_URL = "https://www.cnnbrasil.com.br/politica/"
METROPOLES_POLITICA_URL = "https://www.metropoles.com/brasil/politica-brasil"
OGLOBO_POLITICA_URL = "https://oglobo.globo.com/politica/"

SOURCE_LABELS = {
    "camara": "Legislativo",
    "senado": "Legislativo",
    "stj": "Judiciário",
    "agencia_brasil": "Pública",
    "g1_politica": "Mídia",
    "folha_poder": "Mídia",
    "poder360": "Mídia",
    "jovem_pan_politica": "Mídia",
    "estadao_politica": "Mídia",
    "veja": "Mídia",
    "cartacapital": "Mídia",
    "uol_noticias": "Mídia",
    "cnn_politica": "Mídia",
    "gazeta_republica": "Mídia",
    "metropoles_politica": "Mídia",
    "oglobo_politica": "Mídia",
    "revista_oeste": "Mídia",
}

SOURCE_NAMES = {
    "camara": "Câmara",
    "senado": "Senado",
    "stj": "STJ",
    "agencia_brasil": "Agência Brasil",
    "g1_politica": "G1 Política",
    "folha_poder": "Folha Poder",
    "poder360": "Poder360",
    "jovem_pan_politica": "Jovem Pan",
    "estadao_politica": "Estadão",
    "veja": "Veja",
    "cartacapital": "CartaCapital",
    "uol_noticias": "UOL Notícias",
    "cnn_politica": "CNN Brasil",
    "gazeta_republica": "Gazeta do Povo",
    "metropoles_politica": "Metrópoles",
    "oglobo_politica": "O Globo",
    "revista_oeste": "Revista Oeste",
}

FEED_SOURCES = [
    ("senado", SENADO_RSS_URL),
    ("stj", STJ_RSS_URL),
    ("agencia_brasil", AGENCIA_BRASIL_POLITICA_RSS_URL),
    ("g1_politica", G1_POLITICA_RSS_URL),
    ("folha_poder", FOLHA_PODER_RSS_URL),
    ("poder360", PODER360_RSS_URL),
    ("jovem_pan_politica", JOVEM_PAN_POLITICA_RSS_URL),
    ("estadao_politica", ESTADAO_POLITICA_RSS_URL),
    ("veja", VEJA_RSS_URL),
    ("cartacapital", CARTACAPITAL_RSS_URL),
    ("uol_noticias", UOL_NOTICIAS_RSS_URL),
    ("revista_oeste", REVISTA_OESTE_RSS_URL),
    ("gazeta_republica", GAZETA_REPUBLICA_RSS_URL),
]

_CACHE_TTL = timedelta(minutes=5)
_cache_data: dict[str, Any] | None = None
_cache_expires_at: datetime | None = None


def _now_utc() -> datetime:
    return datetime.now(timezone.utc)


def _parse_datetime(value: str | None) -> datetime | None:
    if not value:
        return None

    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)
    except ValueError:
        pass

    try:
        parsed = parsedate_to_datetime(value)
        return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)
    except (TypeError, ValueError, IndexError):
        return None


def _entry_datetime(entry: Any) -> datetime | None:
    published_parsed = entry.get("published_parsed") or entry.get("updated_parsed")
    if published_parsed:
        return datetime(*published_parsed[:6], tzinfo=timezone.utc)

    return _parse_datetime(entry.get("published") or entry.get("updated"))


def _clean_summary(value: str | None) -> str | None:
    if not value:
        return None

    text = BeautifulSoup(value, "html.parser").get_text(" ", strip=True)
    text = " ".join(text.split())
    return text[:280] if text else None


async def _fetch_feed(
    client: httpx.AsyncClient,
    url: str,
    source_key: str,
    limit: int = 6,
    link_contains: tuple[str, ...] | None = None,
) -> list[dict[str, Any]]:
    response = await client.get(url)
    response.raise_for_status()
    parsed = feedparser.parse(response.text)

    items: list[dict[str, Any]] = []
    for entry in parsed.entries[:limit]:
        title = " ".join(str(entry.get("title", "")).split())
        link = str(entry.get("link", "")).strip()
        if not title or not link:
            continue
        if link_contains and not any(fragment in link for fragment in link_contains):
            continue

        items.append(
            {
                "source_key": source_key,
                "source": SOURCE_NAMES[source_key],
                "title": title,
                "url": link,
                "published_at": _entry_datetime(entry),
                "summary": _clean_summary(entry.get("summary") or entry.get("description")),
                "tags": [str(tag.get("term")).strip() for tag in entry.get("tags", []) if tag.get("term")],
            }
        )

    return items


def _normalize_url(url: str, base_url: str) -> str:
    if url.startswith("http://") or url.startswith("https://"):
        return url
    if url.startswith("/"):
        parts = base_url.split("/", 3)
        return f"{parts[0]}//{parts[2]}{url}"
    return f"{base_url.rstrip('/')}/{url.lstrip('/')}"


async def _fetch_html_links(
    client: httpx.AsyncClient,
    *,
    url: str,
    source_key: str,
    url_contains: tuple[str, ...],
    limit: int = 6,
) -> list[dict[str, Any]]:
    response = await client.get(url)
    response.raise_for_status()
    soup = BeautifulSoup(response.text, "html.parser")

    items: list[dict[str, Any]] = []
    seen: set[str] = set()
    for anchor in soup.find_all("a", href=True):
        href = anchor["href"].strip()
        text = " ".join(anchor.get_text(" ", strip=True).split())
        if not href or not text or len(text) < 20:
            continue
        if not any(fragment in href for fragment in url_contains):
            continue

        full_url = _normalize_url(href, url)
        if full_url in seen:
            continue

        seen.add(full_url)
        items.append(
            {
                "source_key": source_key,
                "source": SOURCE_NAMES[source_key],
                "title": text,
                "url": full_url,
                "published_at": None,
                "summary": None,
                "tags": [],
            }
        )
        if len(items) >= limit:
            break

    return items


async def _fetch_camara_events(client: httpx.AsyncClient) -> list[dict[str, Any]]:
    response = await client.get(CAMARA_EVENTS_URL, headers={"accept": "application/json"})
    response.raise_for_status()
    payload = response.json()

    items: list[dict[str, Any]] = []
    for event in payload.get("dados", [])[:8]:
        description = " ".join(str(event.get("descricao") or "").split())
        organ = None
        if event.get("orgaos"):
            organ = event["orgaos"][0].get("nomeResumido") or event["orgaos"][0].get("sigla")

        items.append(
            {
                "source_key": "camara",
                "source": SOURCE_NAMES["camara"],
                "title": description or str(event.get("descricaoTipo") or "Evento da Câmara"),
                "url": str(event.get("uri") or "").strip(),
                "published_at": _parse_datetime(event.get("dataHoraInicio")),
                "summary": str(event.get("descricaoTipo") or "").strip() or None,
                "tags": [str(organ).strip()] if organ else [],
            }
        )

    return items


def _build_source_cards(items: list[dict[str, Any]]) -> list[dict[str, Any]]:
    cards: list[dict[str, Any]] = []
    by_source: dict[str, list[dict[str, Any]]] = {}
    for item in items:
        by_source.setdefault(item["source_key"], []).append(item)

    for source_key, source_name in SOURCE_NAMES.items():
        source_items = by_source.get(source_key, [])
        latest = sorted(
            source_items,
            key=lambda item: item.get("published_at") or datetime.min.replace(tzinfo=timezone.utc),
            reverse=True,
        )[0] if source_items else None

        cards.append(
            {
                "source_key": source_key,
                "source": source_name,
                "label": SOURCE_LABELS[source_key],
                "count": len(source_items),
                "last_update": latest.get("published_at") if latest else None,
                "latest_title": latest.get("title") if latest else None,
                "latest_url": latest.get("url") if latest else None,
            }
        )

    return cards


def _build_topics(items: list[dict[str, Any]]) -> list[str]:
    counter: Counter[str] = Counter()
    for item in items:
        for tag in item.get("tags", []):
            clean_tag = " ".join(str(tag).split())
            if clean_tag and len(clean_tag) > 2:
                counter[clean_tag] += 1

    return [topic for topic, _ in counter.most_common(8)]


def _build_balanced_headlines(items: list[dict[str, Any]], limit: int) -> list[dict[str, Any]]:
    by_source: dict[str, list[dict[str, Any]]] = {}
    for item in items:
        by_source.setdefault(item["source_key"], []).append(item)

    balanced: list[dict[str, Any]] = []
    while len(balanced) < limit:
        added_in_round = False
        for source_key in SOURCE_NAMES:
            source_items = by_source.get(source_key, [])
            if not source_items:
                continue
            balanced.append(source_items.pop(0))
            added_in_round = True
            if len(balanced) >= limit:
                break
        if not added_in_round:
            break

    return balanced


async def get_live_overview(force_refresh: bool = False) -> dict[str, Any]:
    global _cache_data, _cache_expires_at

    now = _now_utc()
    if not force_refresh and _cache_data and _cache_expires_at and now < _cache_expires_at:
        return _cache_data

    timeout = httpx.Timeout(20.0, connect=10.0)
    headers = {"user-agent": "portal-politica/0.1 (+live overview)"}

    async with httpx.AsyncClient(timeout=timeout, headers=headers, follow_redirects=True) as client:
        gathered = await asyncio.gather(
            _fetch_camara_events(client),
            *[
                _fetch_feed(
                    client,
                    feed_url,
                    source_key,
                    link_contains=("/republica/",) if source_key == "gazeta_republica" else None,
                )
                for source_key, feed_url in FEED_SOURCES
            ],
            _fetch_html_links(
                client,
                url=CNN_POLITICA_URL,
                source_key="cnn_politica",
                url_contains=("/politica/", "/blogs/",),
            ),
            _fetch_html_links(
                client,
                url=METROPOLES_POLITICA_URL,
                source_key="metropoles_politica",
                url_contains=("/brasil/", "/blog-do-noblat/"),
            ),
            _fetch_html_links(
                client,
                url=OGLOBO_POLITICA_URL,
                source_key="oglobo_politica",
                url_contains=("/politica/",),
            ),
            return_exceptions=True,
        )

    items: list[dict[str, Any]] = []
    for result in gathered:
        if isinstance(result, Exception):
            continue
        items.extend(result)

    items.sort(key=lambda item: item.get("published_at") or datetime.min.replace(tzinfo=timezone.utc), reverse=True)

    payload = {
        "generated_at": now,
        "ticker_items": _build_balanced_headlines(items, 18),
        "top_headlines": _build_balanced_headlines(items, 24),
        "source_cards": _build_source_cards(items),
        "trending_topics": _build_topics(items),
    }

    _cache_data = payload
    _cache_expires_at = now + _CACHE_TTL
    return payload
