import { getLiveOverview } from "./live-overview";
import { formatDateTime, inferSentiment, isInstitutionalSource, normalizeText } from "./portal-data";

export type InstitutionCard = {
  source: string;
  count: number;
  lastUpdate: string;
  latestTitle: string | null;
};

export type InstitutionEvent = {
  source: string;
  title: string;
  time: string;
  sentiment: number;
  url: string;
};

export type InstitutionsOverview = {
  generatedAt: string | null;
  cards: InstitutionCard[];
  events: InstitutionEvent[];
};

export async function getInstitutionsOverview(): Promise<InstitutionsOverview> {
  const overview = await getLiveOverview();
  const institutionalHeadlines = (overview?.top_headlines ?? []).filter((item) => isInstitutionalSource(item.source));
  const cards = (overview?.source_cards ?? [])
    .filter((card) => isInstitutionalSource(card.source))
    .map((card) => ({
      source: card.source,
      count: card.count,
      lastUpdate: formatDateTime(card.last_update),
      latestTitle: card.latest_title,
    }));

  const events = institutionalHeadlines.slice(0, 16).map((item) => ({
    source: item.source,
    title: item.title,
    time: formatDateTime(item.published_at),
    sentiment: inferSentiment(item.title, item.summary),
    url: item.url,
  }));

  return {
    generatedAt: overview?.generated_at ?? null,
    cards,
    events,
  };
}
