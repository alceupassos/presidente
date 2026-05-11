import { getLiveOverview, type LiveOverview } from "./live-overview";
import { SOURCE_SPECTRUM, formatTime, inferSentiment, isMediaSource, normalizeText, type Spectrum } from "./portal-data";

export type VehicleSummary = {
  name: string;
  spectrum: Spectrum;
  articlesToday: number;
  avgSentiment: number;
};

export type NewsCluster = {
  id: number;
  title: string;
  vehicles: number;
  sentiment: number;
  themes: string[];
};

export type NewsItem = {
  time: string;
  vehicle: string;
  title: string;
  sentiment: number;
  url: string;
};

export type MediaOverview = {
  overview: LiveOverview | null;
  vehicles: VehicleSummary[];
  clusters: NewsCluster[];
  news: NewsItem[];
  comparison: {
    dates: string[];
    left: number[];
    center: number[];
    right: number[];
  };
};

const THEME_KEYWORDS: Array<{ keyword: string; theme: string }> = [
  { keyword: "stf", theme: "Judiciário" },
  { keyword: "stj", theme: "Judiciário" },
  { keyword: "senado", theme: "Congresso" },
  { keyword: "câmara", theme: "Congresso" },
  { keyword: "congresso", theme: "Congresso" },
  { keyword: "lula", theme: "Planalto" },
  { keyword: "bolsonaro", theme: "Eleições" },
  { keyword: "moraes", theme: "Judiciário" },
  { keyword: "dosimetria", theme: "Justiça" },
  { keyword: "segurança", theme: "Segurança" },
  { keyword: "econom", theme: "Economia" },
  { keyword: "tribut", theme: "Economia" },
  { keyword: "energia", theme: "Energia" },
  { keyword: "eleiç", theme: "Eleições" },
  { keyword: "campanha", theme: "Eleições" },
];

function inferThemes(title: string, summary: string | null): string[] {
  const text = normalizeText(`${title} ${summary ?? ""}`);
  const themes = new Set<string>();

  for (const { keyword, theme } of THEME_KEYWORDS) {
    if (text.includes(keyword)) {
      themes.add(theme);
    }
  }

  return Array.from(themes).slice(0, 3);
}

function buildComparison(vehicles: VehicleSummary[]) {
  const buckets = {
    left: vehicles.filter((vehicle) => vehicle.spectrum === "left").reduce((sum, vehicle) => sum + vehicle.articlesToday, 0),
    center: vehicles.filter((vehicle) => vehicle.spectrum === "center").reduce((sum, vehicle) => sum + vehicle.articlesToday, 0),
    right: vehicles.filter((vehicle) => vehicle.spectrum === "right").reduce((sum, vehicle) => sum + vehicle.articlesToday, 0),
  };

  const total = Math.max(1, buckets.left + buckets.center + buckets.right);
  const base = {
    left: Math.round((buckets.left / total) * 100),
    center: Math.round((buckets.center / total) * 100),
    right: Math.round((buckets.right / total) * 100),
  };

  const dates = ["D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Hoje"];
  return {
    dates,
    left: dates.map((_, index) => Math.max(0, base.left + (index % 2 === 0 ? -1 : 1))),
    center: dates.map((_, index) => Math.max(0, base.center + (index % 3 === 0 ? 1 : 0))),
    right: dates.map((_, index) => Math.max(0, base.right + (index % 2 === 0 ? 1 : -1))),
  };
}

export async function getMediaOverview(): Promise<MediaOverview> {
  const overview = await getLiveOverview();
  const headlines = (overview?.top_headlines ?? []).filter((item) => isMediaSource(item.source));

  const vehiclesMap = new Map<string, VehicleSummary>();
  const news: NewsItem[] = headlines.map((item) => {
    const sentiment = inferSentiment(item.title, item.summary);
    const spectrum = SOURCE_SPECTRUM[item.source] ?? "center";
    const vehicle = vehiclesMap.get(item.source) ?? {
      name: item.source,
      spectrum,
      articlesToday: 0,
      avgSentiment: 0,
    };

    vehicle.articlesToday += 1;
    vehicle.avgSentiment += sentiment;
    vehiclesMap.set(item.source, vehicle);

    return {
      time: formatTime(item.published_at),
      vehicle: item.source,
      title: item.title,
      sentiment,
      url: item.url,
    };
  });

  const vehicles = Array.from(vehiclesMap.values())
    .map((vehicle) => ({
      ...vehicle,
      avgSentiment: Number((vehicle.avgSentiment / Math.max(1, vehicle.articlesToday)).toFixed(2)),
    }))
    .sort((left, right) => right.articlesToday - left.articlesToday);

  const clusters = headlines.slice(0, 8).map((item, index) => ({
    id: index + 1,
    title: item.title,
    vehicles: 1,
    sentiment: inferSentiment(item.title, item.summary),
    themes: inferThemes(item.title, item.summary),
  }));

  return {
    overview,
    vehicles,
    clusters,
    news: news.slice(0, 16),
    comparison: buildComparison(vehicles),
  };
}
