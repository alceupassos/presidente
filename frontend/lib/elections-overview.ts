import { getLiveOverview } from "./live-overview";
import { CANDIDATES, extractCandidateMentions, formatDateTime, inferSentiment, isMediaSource } from "./portal-data";

export type CandidateCoverage = {
  name: string;
  party: string;
  color: string;
  mentions: number;
  share: number;
  sentiment: number;
};

export type ElectionHeadline = {
  title: string;
  source: string;
  time: string;
  url: string;
  mentions: string[];
};

export type ElectionsOverview = {
  generatedAt: string | null;
  candidates: CandidateCoverage[];
  headlines: ElectionHeadline[];
};

export async function getElectionsOverview(): Promise<ElectionsOverview> {
  const overview = await getLiveOverview();
  const mediaItems = (overview?.top_headlines ?? []).filter((item) => isMediaSource(item.source));
  const { counts, withMentions } = extractCandidateMentions(mediaItems);
  const totalMentions = Math.max(1, Array.from(counts.values()).reduce((sum, count) => sum + count, 0));

  const candidates = CANDIDATES.map((candidate) => {
    const related = withMentions.filter(({ mentions }) => mentions.some((mention) => mention.name === candidate.name));
    const sentiment = related.length
      ? Number((related.reduce((sum, entry) => sum + inferSentiment(entry.item.title, entry.item.summary), 0) / related.length).toFixed(2))
      : 0;

    return {
      name: candidate.name,
      party: candidate.party,
      color: candidate.color,
      mentions: counts.get(candidate.name) ?? 0,
      share: Number((((counts.get(candidate.name) ?? 0) / totalMentions) * 100).toFixed(1)),
      sentiment,
    };
  }).filter((candidate) => candidate.mentions > 0).sort((left, right) => right.mentions - left.mentions);

  const headlines = withMentions
    .filter(({ mentions }) => mentions.length > 0)
    .slice(0, 12)
    .map(({ item, mentions }) => ({
      title: item.title,
      source: item.source,
      time: formatDateTime(item.published_at),
      url: item.url,
      mentions: mentions.map((mention) => mention.name),
    }));

  return {
    generatedAt: overview?.generated_at ?? null,
    candidates,
    headlines,
  };
}
