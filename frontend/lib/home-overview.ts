import type { LiveHeadline, LiveOverview } from "./live-overview";
import { getLiveOverview } from "./live-overview";
import { formatDateTime, inferSentiment, isInstitutionalSource, isMediaSource, normalizeText } from "./portal-data";

export type HomeMetric = {
  label: string;
  value: string;
  detail: string;
};

export type SourcePulse = {
  source: string;
  count: number;
  share: number;
  kind: "institutional" | "media";
  lastUpdate: string;
  latestTitle: string | null;
};

export type HeatCell = {
  source: string;
  theme: string;
  value: number;
};

export type RankedHeadline = {
  source: string;
  title: string;
  url: string;
  summary: string | null;
  publishedAt: string | null;
  urgency: number;
  themes: string[];
};

export type HomeOverviewData = {
  overview: LiveOverview | null;
  generatedAt: string;
  metrics: HomeMetric[];
  sourcePulse: SourcePulse[];
  heatmap: HeatCell[];
  headlines: RankedHeadline[];
  topicTreemap: Array<{ name: string; value: number }>;
};

function sourceKind(source: string): "institutional" | "media" {
  return isInstitutionalSource(source) ? "institutional" : "media";
}

const THEME_RULES: Array<{ keyword: string; theme: string }> = [
  { keyword: "stf", theme: "Justiça" },
  { keyword: "stj", theme: "Justiça" },
  { keyword: "senado", theme: "Congresso" },
  { keyword: "camara", theme: "Congresso" },
  { keyword: "congresso", theme: "Congresso" },
  { keyword: "lula", theme: "Planalto" },
  { keyword: "bolsonaro", theme: "Eleições" },
  { keyword: "moraes", theme: "Justiça" },
  { keyword: "econom", theme: "Economia" },
  { keyword: "tarifa", theme: "Economia" },
  { keyword: "energia", theme: "Energia" },
  { keyword: "seguranca", theme: "Segurança" },
  { keyword: "guerra", theme: "Mundo" },
  { keyword: "trump", theme: "Mundo" },
  { keyword: "ira", theme: "Mundo" },
];

function inferThemes(item: LiveHeadline): string[] {
  const text = normalizeText(`${item.title} ${item.summary ?? ""}`);
  const themes = new Set<string>();
  for (const rule of THEME_RULES) {
    if (text.includes(rule.keyword)) themes.add(rule.theme);
  }
  return Array.from(themes).slice(0, 3);
}

function computeUrgency(item: LiveHeadline): number {
  const sentiment = Math.abs(inferSentiment(item.title, item.summary));
  const publishedAt = item.published_at ? new Date(item.published_at).getTime() : 0;
  const recencyHours = publishedAt ? Math.max(1, (Date.now() - publishedAt) / 36e5) : 24;
  return Number(((1 / recencyHours) * 4 + sentiment * 6).toFixed(2));
}

export async function getHomeOverview(): Promise<HomeOverviewData> {
  const overview = await getLiveOverview();
  const sourceCards = overview?.source_cards ?? [];
  const headlines = overview?.top_headlines ?? [];
  const totalCount = sourceCards.reduce((sum, card) => sum + card.count, 0);
  const mediaCount = sourceCards.filter((card) => isMediaSource(card.source)).reduce((sum, card) => sum + card.count, 0);
  const institutionalCount = sourceCards.filter((card) => isInstitutionalSource(card.source)).reduce((sum, card) => sum + card.count, 0);

  const metrics: HomeMetric[] = [
    {
      label: "Ritmo de cobertura",
      value: `${headlines.length} manchetes`,
      detail: `${mediaCount} itens de mídia no recorte principal`,
    },
    {
      label: "Pulso institucional",
      value: `${institutionalCount} sinais`,
      detail: "Câmara, Senado e STJ acompanhados em tempo real",
    },
    {
      label: "Diversidade de fontes",
      value: `${sourceCards.length} origens`,
      detail: "veículos e fontes oficiais no mesmo radar",
    },
  ];

  const sourcePulse: SourcePulse[] = sourceCards
    .map((card) => ({
      source: card.source,
      count: card.count,
      share: totalCount ? Number(((card.count / totalCount) * 100).toFixed(1)) : 0,
      kind: sourceKind(card.source),
      lastUpdate: formatDateTime(card.last_update),
      latestTitle: card.latest_title,
    }))
    .sort((left, right) => right.count - left.count);

  const heatIndex = new Map<string, number>();
  const topicCounter = new Map<string, number>();
  const rankedHeadlines: RankedHeadline[] = headlines.map((item) => {
    const themes = inferThemes(item);
    for (const theme of themes) {
      const key = `${item.source}::${theme}`;
      heatIndex.set(key, (heatIndex.get(key) ?? 0) + 1);
      topicCounter.set(theme, (topicCounter.get(theme) ?? 0) + 1);
    }

    return {
      source: item.source,
      title: item.title,
      url: item.url,
      summary: item.summary,
      publishedAt: formatDateTime(item.published_at),
      urgency: computeUrgency(item),
      themes,
    };
  }).sort((left, right) => right.urgency - left.urgency);

  const heatmap: HeatCell[] = Array.from(heatIndex.entries()).map(([key, value]) => {
    const [source, theme] = key.split("::");
    return { source, theme, value };
  });

  const topicTreemap = Array.from(topicCounter.entries())
    .map(([name, value]) => ({ name, value }))
    .sort((left, right) => right.value - left.value);

  return {
    overview,
    generatedAt: overview ? formatDateTime(overview.generated_at) : "Sem conexão",
    metrics,
    sourcePulse,
    heatmap,
    headlines: rankedHeadlines,
    topicTreemap,
  };
}
