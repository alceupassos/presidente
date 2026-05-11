export type LiveHeadline = {
  source: string;
  title: string;
  url: string;
  published_at: string | null;
  summary: string | null;
};

export type LiveSourceCard = {
  source: string;
  label: string;
  count: number;
  last_update: string | null;
  latest_title: string | null;
  latest_url: string | null;
};

export type LiveOverview = {
  generated_at: string;
  ticker_items: LiveHeadline[];
  top_headlines: LiveHeadline[];
  source_cards: LiveSourceCard[];
  trending_topics: string[];
};

const API_BASE_URL = process.env.PORTAL_POLITICA_API_URL ?? "http://localhost:8000/api/v1";

export async function getLiveOverview(): Promise<LiveOverview | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/overview/live`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as LiveOverview;
  } catch {
    return null;
  }
}
