import type { LiveHeadline, LiveOverview, LiveSourceCard } from "./live-overview";
import type { Headline, SourcePulseItem, TerminalData, TickerItem, TopicTreemapItem } from "./terminal-types";
import { TERMINAL_FALLBACK_DATA } from "./terminal-data";

export type TerminalLiveSources = {
  headlines: "live" | "fallback";
  ticker: "live" | "fallback";
  sourcePulse: "live" | "fallback";
  topicTreemap: "live" | "fallback";
  /** True when last client fetch succeeded */
  liveConnected: boolean;
};

export type MergedTerminalView = {
  data: TerminalData;
  sources: TerminalLiveSources;
};

const SOURCE_KEY_TO_OUTLET: Record<string, string> = {
  camara: "camara",
  senado: "senado",
  stj: "stj",
  agencia_brasil: "g1",
  g1_politica: "g1",
  folha_poder: "folha",
  poder360: "poder",
  jovem_pan_politica: "jovem",
  estadao_politica: "estadao",
  veja: "veja",
  cartacapital: "carta",
  uol_noticias: "uol",
  cnn_politica: "cnn",
  gazeta_republica: "globo",
  metropoles_politica: "metrop",
  oglobo_politica: "globo",
  revista_oeste: "antag",
};

const TREEMAP_COLORS = ["#E11D2A", "#F58220", "#1E5BB8", "#1B7F4B", "#7C3AED", "#A21CAF", "#0F766E", "#2563EB", "#BE123C", "#B45309"];

const MENTION_PATTERNS: { id: string; test: RegExp }[] = [
  { id: "lula", test: /\blula\b/i },
  { id: "flavio", test: /\bflávio\b|\bflavio\b|bolsonaro/i },
  { id: "zema", test: /\bzema\b/i },
  { id: "caiado", test: /\bcaiado\b/i },
  { id: "renan", test: /\brenan\b|\bmbl\b/i },
];

function slugFromSourceKey(key: string | undefined): string {
  if (!key) return "uol";
  return SOURCE_KEY_TO_OUTLET[key] ?? key.replace(/_politica$|_noticias$/i, "").slice(0, 12);
}

function deriveMentions(title: string, summary: string): string[] {
  const blob = `${title} ${summary}`;
  const out: string[] = [];
  for (const { id, test } of MENTION_PATTERNS) {
    if (test.test(blob)) out.push(id);
  }
  return out;
}

function simpleHash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function liveSentiment(title: string, summary: string): number {
  const t = `${title} ${summary}`.toLowerCase();
  let s = 0;
  if (/\baprova|vitória|cresce|alta\b/i.test(t)) s += 0.12;
  if (/\bveta|nega|queda|crise|rejei\b/i.test(t)) s -= 0.12;
  return Math.max(-0.35, Math.min(0.35, s));
}

function liveUrgency(title: string, publishedAt: string | null): number {
  const base = 5.5 + (simpleHash(title) % 40) / 20;
  if (!publishedAt) return Math.min(9.5, base + 0.5);
  const d = new Date(publishedAt);
  if (Number.isNaN(d.getTime())) return base;
  const ageH = (Date.now() - d.getTime()) / 3600000;
  if (ageH < 2) return Math.min(9.8, base + 1.8);
  if (ageH < 6) return Math.min(9.4, base + 1.2);
  return base;
}

function formatTimeBr(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
}

function formatLastCard(iso: string | null): string {
  if (!iso) return "—";
  return formatTimeBr(iso);
}

function mapLiveHeadline(h: LiveHeadline, index: number): Headline {
  const key = h.source_key ?? "";
  const outlet = slugFromSourceKey(key);
  const summary = h.summary ?? "";
  const themes = h.tags && h.tags.length > 0 ? h.tags.slice(0, 3) : ["Geral"];
  return {
    id: 20000 + index,
    outlet,
    outletDisplay: h.source,
    title: h.title,
    summary,
    themes,
    time: formatTimeBr(h.published_at),
    urgency: liveUrgency(h.title, h.published_at),
    sentiment: liveSentiment(h.title, summary),
    mentions: deriveMentions(h.title, summary),
    dataSource: "live",
  };
}

function mapTicker(h: LiveHeadline): TickerItem {
  const sent = liveSentiment(h.title, h.summary ?? "");
  const tone = sent > 0.08 ? "up" : sent < -0.08 ? "down" : "neutral";
  const tag = (h.source_key ?? "RSS").replace(/_politica$/i, "").toUpperCase().slice(0, 8);
  return {
    tag: tag || "NEWS",
    text: h.title.slice(0, 200),
    tone,
    dataSource: "live",
  };
}

function mapSourceCards(cards: LiveSourceCard[]): SourcePulseItem[] {
  const withKey = cards.filter((c) => (c.count ?? 0) > 0);
  const total = withKey.reduce((s, c) => s + (c.count ?? 0), 0) || 1;
  return withKey.map((c) => {
    const key = c.source_key ?? "";
    const outlet = slugFromSourceKey(key);
    return {
      outlet,
      count: c.count,
      share: Math.round(((c.count ?? 0) / total) * 1000) / 10,
      last: formatLastCard(c.last_update),
      latest: (c.latest_title ?? "—").slice(0, 120),
      dataSource: "live",
    };
  });
}

function mapTrendingTopics(topics: string[]): TopicTreemapItem[] {
  const max = Math.max(...topics.map((t) => t.length + 50), 1);
  return topics.map((name, i) => ({
    name,
    value: Math.max(12, Math.round(max - i * (max / (topics.length + 1)))),
    color: TREEMAP_COLORS[i % TREEMAP_COLORS.length],
  }));
}

export function mergeTerminalWithLive(live: LiveOverview | null): MergedTerminalView {
  const base = TERMINAL_FALLBACK_DATA;
  if (!live || (!live.top_headlines?.length && !live.ticker_items?.length)) {
    return {
      data: {
        ...base,
        // Use bundle clock so SSR and first client paint match (avoids hydration mismatch).
        now: base.now,
        headlines: base.headlines.map((h) => ({ ...h, dataSource: "fallback" as const })),
        tickerItems: base.tickerItems.map((t) => ({ ...t, dataSource: "fallback" as const })),
        sourcePulse: base.sourcePulse.map((s) => ({ ...s, dataSource: "fallback" as const })),
      },
      sources: {
        headlines: "fallback",
        ticker: "fallback",
        sourcePulse: "fallback",
        topicTreemap: "fallback",
        liveConnected: false,
      },
    };
  }

  const headlines =
    live.top_headlines.length > 0
      ? live.top_headlines.map(mapLiveHeadline)
      : base.headlines.map((h) => ({ ...h, dataSource: "fallback" as const }));

  const tickerItems =
    live.ticker_items.length > 0 ? live.ticker_items.map(mapTicker) : base.tickerItems.map((t) => ({ ...t, dataSource: "fallback" as const }));

  const pulseLive = mapSourceCards(live.source_cards ?? []);
  const sourcePulse = pulseLive.length > 0 ? pulseLive : base.sourcePulse.map((s) => ({ ...s, dataSource: "fallback" as const }));

  const topicLive = mapTrendingTopics(live.trending_topics ?? []);
  const topicTreemap = topicLive.length > 0 ? topicLive : base.topicTreemap;

  return {
    data: {
      ...base,
      now: base.now,
      headlines,
      tickerItems,
      sourcePulse,
      topicTreemap,
    },
    sources: {
      headlines: live.top_headlines.length > 0 ? "live" : "fallback",
      ticker: live.ticker_items.length > 0 ? "live" : "fallback",
      sourcePulse: pulseLive.length > 0 ? "live" : "fallback",
      topicTreemap: topicLive.length > 0 ? "live" : "fallback",
      liveConnected: true,
    },
  };
}
