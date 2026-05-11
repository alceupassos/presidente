import type { LiveHeadline } from "./live-overview";

export type SourceKind = "institutional" | "media";
export type Spectrum = "left" | "center" | "right";

export const SOURCE_KIND: Record<string, SourceKind> = {
  "Câmara": "institutional",
  "Senado": "institutional",
  "STJ": "institutional",
  "Agência Brasil": "media",
  "G1 Política": "media",
  "Folha Poder": "media",
  "Poder360": "media",
  "Jovem Pan": "media",
  "Estadão": "media",
  "Veja": "media",
  "CartaCapital": "media",
  "UOL Notícias": "media",
  "CNN Brasil": "media",
  "Gazeta do Povo": "media",
  "Metrópoles": "media",
  "O Globo": "media",
  "Revista Oeste": "media",
};

export const SOURCE_SPECTRUM: Record<string, Spectrum> = {
  "Agência Brasil": "center",
  "CartaCapital": "left",
  "CNN Brasil": "center",
  "Estadão": "center",
  "Folha Poder": "center",
  "G1 Política": "center",
  "Gazeta do Povo": "right",
  "Jovem Pan": "right",
  "Metrópoles": "center",
  "O Globo": "center",
  "Poder360": "center",
  "Revista Oeste": "right",
  "UOL Notícias": "center",
  "Veja": "center",
};

export const CANDIDATES = [
  { name: "Lula", aliases: ["lula", "luiz inacio lula da silva"], party: "PT", color: "#e11d48" },
  { name: "Bolsonaro", aliases: ["bolsonaro", "jair bolsonaro", "flavio bolsonaro", "michelle bolsonaro"], party: "PL", color: "#15803d" },
  { name: "Ciro Gomes", aliases: ["ciro", "ciro gomes"], party: "PDT", color: "#c2410c" },
  { name: "Marina Silva", aliases: ["marina", "marina silva"], party: "Rede", color: "#0369a1" },
  { name: "Romeu Zema", aliases: ["zema", "romeu zema"], party: "Novo", color: "#1d4ed8" },
  { name: "Ronaldo Caiado", aliases: ["caiado", "ronaldo caiado"], party: "União", color: "#6b7280" },
];

export function normalizeText(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function isMediaSource(source: string) {
  return SOURCE_KIND[source] === "media";
}

export function isInstitutionalSource(source: string) {
  return SOURCE_KIND[source] === "institutional";
}

export function inferSentiment(title: string, summary: string | null): number {
  const text = normalizeText(`${title} ${summary ?? ""}`);
  const positive = ["aprova", "avanca", "cresce", "ganha", "defende", "acordo", "reduz", "promulgada"];
  const negative = ["nega", "rejeita", "acus", "fraude", "suspende", "pris", "crise", "agress", "desinform"];

  let score = 0;
  for (const token of positive) {
    if (text.includes(token)) score += 0.2;
  }
  for (const token of negative) {
    if (text.includes(token)) score -= 0.2;
  }

  return Math.max(-1, Math.min(1, Number(score.toFixed(2))));
}

export function extractCandidateMentions(items: LiveHeadline[]) {
  const counts = new Map<string, number>();
  const withMentions = items.map((item) => {
    const text = normalizeText(`${item.title} ${item.summary ?? ""}`);
    const mentions = CANDIDATES.filter((candidate) => candidate.aliases.some((alias) => text.includes(alias)));
    for (const candidate of mentions) {
      counts.set(candidate.name, (counts.get(candidate.name) ?? 0) + 1);
    }
    return { item, mentions };
  });

  return {
    counts,
    withMentions,
  };
}

export function formatTime(value: string | null) {
  if (!value) return "Sem horário";
  return new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export function formatDateTime(value: string | null) {
  if (!value) return "Sem horário";
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}
