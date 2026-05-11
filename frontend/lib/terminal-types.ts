// Portal Política 2026 — Terminal data types

export type Candidate = {
  id: string;
  name: string;
  short: string;
  party: string;
  color: string;
  spectrum: "left" | "center" | "right";
  mentions: number;
  share: number;
  sentiment: number;
  trend7d: number[];
  poll: number;
  pollDelta: number;
  rejection: number;
  incumbent: boolean;
};

export type Outlet = {
  id: string;
  name: string;
  kind: "media" | "institutional";
  spectrum: "left" | "center" | "right";
  weight: number;
};

export type SourcePulseItem = {
  outlet: string;
  count: number;
  share: number;
  last: string;
  latest: string;
  dataSource?: "live" | "fallback";
};

export type Headline = {
  id: number;
  /** Terminal outlet slug when known (chips / heat map); may be a live `source_key` if unmapped */
  outlet: string;
  /** Human-readable source when `outlet` has no match in static OUTLETS */
  outletDisplay?: string;
  title: string;
  summary: string;
  themes: string[];
  time: string;
  urgency: number;
  sentiment: number;
  mentions: string[];
  /** live = RSS/overview; fallback = design bundle mock */
  dataSource?: "live" | "fallback";
};

export type HeatGrid = {
  outlets: string[];
  themes: string[];
  grid: Record<string, Record<string, number>>;
};

export type AgendaItem = {
  time: string;
  organ: string;
  title: string;
  kind: string;
  status: "done" | "live" | "next";
};

export type TopicTreemapItem = {
  name: string;
  value: number;
  color: string;
};

export type Spectrum24H = {
  hours: string[];
  left: number[];
  center: number[];
  right: number[];
};

export type TickerItem = {
  tag: string;
  text: string;
  tone: "up" | "down" | "neutral";
  dataSource?: "live" | "fallback";
};

export type PaletteName = "onyx" | "carbon" | "midnight" | "paper";

export type Palette = {
  bg: string;
  surface: string;
  surface2: string;
  border: string;
  text: string;
  dim: string;
  muted: string;
  accent: string;
  up: string;
  down: string;
  flat: string;
  cyan: string;
  mag: string;
  name: string;
};

export type DensityName = "tight" | "regular" | "comfy";

export type Density = {
  pad: number;
  rowH: number;
  fontSize: number;
  gap: number;
  lineH: number;
};

export type LayoutName = "grid" | "wide" | "three" | "single";

export type HeroName = "ticker" | "feed" | "editorial";

export type ChartStyleName = "bars" | "lines";

export type TerminalTweaks = {
  palette: PaletteName;
  mono: "ibm" | "jet" | "geist" | "berk";
  sans: "inter" | "geist" | "graphik" | "serif" | "plexserif";
  density: DensityName;
  layout: LayoutName;
  chartStyle: ChartStyleName;
  hero: HeroName;
  showFunctionBar: boolean;
  blink: boolean;
};

export type TerminalData = {
  now: Date;
  candidates: Candidate[];
  outlets: Outlet[];
  sourcePulse: SourcePulseItem[];
  headlines: Headline[];
  heatGrid: HeatGrid;
  agendaToday: AgendaItem[];
  topicTreemap: TopicTreemapItem[];
  spectrum24h: Spectrum24H;
  tickerItems: TickerItem[];
  themes: string[];
};