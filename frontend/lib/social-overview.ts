import { getLiveOverview } from "./live-overview";
import { CANDIDATES, extractCandidateMentions, formatDateTime, isMediaSource } from "./portal-data";

export type TrendingTopic = {
  topic: string;
  volume: number;
};

export type TopAccount = {
  name: string;
  handle: string;
  platform: string;
  mentions: number;
  trendLabel: string;
};

export type ViralStory = {
  source: string;
  title: string;
  time: string;
  url: string;
};

export type SocialOverview = {
  topics: TrendingTopic[];
  accounts: TopAccount[];
  viralStories: ViralStory[];
};

const HANDLE_BY_CANDIDATE: Record<string, string> = {
  Lula: "@LulaOficial",
  Bolsonaro: "@jairbolsonaro",
  "Ciro Gomes": "@cirogomes",
  "Marina Silva": "@MarinaSilva",
  "Romeu Zema": "@RomeuZema",
  "Ronaldo Caiado": "@ronaldocaiado",
};

export async function getSocialOverview(): Promise<SocialOverview> {
  const overview = await getLiveOverview();
  const mediaItems = (overview?.top_headlines ?? []).filter((item) => isMediaSource(item.source));
  const { counts } = extractCandidateMentions(mediaItems);

  const accounts = CANDIDATES
    .map((candidate) => ({
      name: candidate.name,
      handle: HANDLE_BY_CANDIDATE[candidate.name] ?? `@${candidate.name.replace(/\s+/g, "")}`,
      platform: "X",
      mentions: counts.get(candidate.name) ?? 0,
      trendLabel: `${counts.get(candidate.name) ?? 0} menções`,
    }))
    .filter((account) => account.mentions > 0)
    .sort((left, right) => right.mentions - left.mentions)
    .slice(0, 8);

  const topics = (overview?.trending_topics ?? []).slice(0, 10).map((topic, index) => ({
    topic,
    volume: Math.max(1, 10000 - index * 750),
  }));

  const viralStories = mediaItems.slice(0, 10).map((item) => ({
    source: item.source,
    title: item.title,
    time: formatDateTime(item.published_at),
    url: item.url,
  }));

  return {
    topics,
    accounts,
    viralStories,
  };
}
