export type LiveHeadline = {
  source_key?: string | null;
  source: string;
  title: string;
  url: string;
  published_at: string | null;
  summary: string | null;
  tags?: string[];
};

export type LiveSourceCard = {
  source_key?: string | null;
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

function apiV1Base(): string {
  const raw =
    (typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL) ||
    (typeof process !== "undefined" && process.env.PORTAL_POLITICA_API_URL) ||
    "http://localhost:8000";
  const base = raw.replace(/\/$/, "");
  if (base.endsWith("/api/v1")) return base;
  return `${base}/api/v1`;
}

/** Server Components / Route handlers — cached revalidation */
export async function getLiveOverview(): Promise<LiveOverview | null> {
  try {
    const response = await fetch(`${apiV1Base()}/overview/live`, {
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

/** Browser polling — no Next.js fetch cache */
export async function fetchLiveOverviewClient(): Promise<LiveOverview | null> {
  try {
    const response = await fetch(`${apiV1Base()}/overview/live`, { cache: "no-store" });
    if (!response.ok) return null;
    return (await response.json()) as LiveOverview;
  } catch {
    return null;
  }
}
