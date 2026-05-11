// Portal Política 2026 — Terminal mock data
import type { TerminalData } from "./terminal-types";

const NOW = new Date("2026-05-11T14:37:00-03:00");

const CANDIDATES = [
  {
    id: "lula",
    name: "Luiz Inácio Lula da Silva",
    short: "Lula",
    party: "PT",
    color: "#E11D2A",
    spectrum: "left" as const,
    mentions: 1842,
    share: 31.4,
    sentiment: -0.08,
    trend7d: [1620, 1701, 1755, 1719, 1782, 1804, 1842],
    poll: 34.1,
    pollDelta: -0.6,
    rejection: 47.2,
    incumbent: true,
  },
  {
    id: "flavio",
    name: "Flávio Bolsonaro",
    short: "F. Bolsonaro",
    party: "PL",
    color: "#1E5BB8",
    spectrum: "right" as const,
    mentions: 1217,
    share: 20.7,
    sentiment: -0.21,
    trend7d: [890, 940, 1010, 1098, 1135, 1180, 1217],
    poll: 22.4,
    pollDelta: +1.8,
    rejection: 52.6,
    incumbent: false,
  },
  {
    id: "zema",
    name: "Romeu Zema",
    short: "Zema",
    party: "NOVO",
    color: "#F58220",
    spectrum: "right" as const,
    mentions: 884,
    share: 15.1,
    sentiment: +0.11,
    trend7d: [720, 740, 766, 802, 845, 871, 884],
    poll: 12.8,
    pollDelta: +0.9,
    rejection: 31.4,
    incumbent: false,
  },
  {
    id: "caiado",
    name: "Ronaldo Caiado",
    short: "Caiado",
    party: "UB",
    color: "#1B7F4B",
    spectrum: "right" as const,
    mentions: 612,
    share: 10.4,
    sentiment: +0.04,
    trend7d: [510, 528, 547, 561, 578, 594, 612],
    poll: 8.6,
    pollDelta: +0.3,
    rejection: 24.9,
    incumbent: false,
  },
  {
    id: "renan",
    name: "Renan Santos",
    short: "R. Santos",
    party: "MBL",
    color: "#7C3AED",
    spectrum: "right" as const,
    mentions: 388,
    share: 6.6,
    sentiment: -0.03,
    trend7d: [180, 210, 246, 288, 322, 360, 388],
    poll: 3.2,
    pollDelta: +0.7,
    rejection: 19.1,
    incumbent: false,
  },
];

const OUTLETS = [
  { id: "folha", name: "Folha de S.Paulo", kind: "media" as const, spectrum: "center" as const, weight: 0.96 },
  { id: "globo", name: "O Globo", kind: "media" as const, spectrum: "center" as const, weight: 0.94 },
  { id: "estadao", name: "Estadão", kind: "media" as const, spectrum: "center" as const, weight: 0.91 },
  { id: "uol", name: "UOL", kind: "media" as const, spectrum: "center" as const, weight: 0.88 },
  { id: "g1", name: "G1 / Globo News", kind: "media" as const, spectrum: "center" as const, weight: 0.97 },
  { id: "cnn", name: "CNN Brasil", kind: "media" as const, spectrum: "center" as const, weight: 0.83 },
  { id: "metrop", name: "Metrópoles", kind: "media" as const, spectrum: "center" as const, weight: 0.86 },
  { id: "poder", name: "Poder360", kind: "media" as const, spectrum: "center" as const, weight: 0.79 },
  { id: "veja", name: "Veja", kind: "media" as const, spectrum: "right" as const, weight: 0.74 },
  { id: "jovem", name: "Jovem Pan", kind: "media" as const, spectrum: "right" as const, weight: 0.71 },
  { id: "antag", name: "O Antagonista", kind: "media" as const, spectrum: "right" as const, weight: 0.62 },
  { id: "carta", name: "Carta Capital", kind: "media" as const, spectrum: "left" as const, weight: 0.58 },
  { id: "bdf", name: "Brasil de Fato", kind: "media" as const, spectrum: "left" as const, weight: 0.49 },
  { id: "icl", name: "ICL Notícias", kind: "media" as const, spectrum: "left" as const, weight: 0.41 },
  { id: "camara", name: "Agência Câmara", kind: "institutional" as const, spectrum: "center" as const, weight: 1.0 },
  { id: "senado", name: "Agência Senado", kind: "institutional" as const, spectrum: "center" as const, weight: 1.0 },
  { id: "stf", name: "STF", kind: "institutional" as const, spectrum: "center" as const, weight: 1.0 },
  { id: "stj", name: "STJ", kind: "institutional" as const, spectrum: "center" as const, weight: 1.0 },
  { id: "planalto", name: "Planalto", kind: "institutional" as const, spectrum: "center" as const, weight: 1.0 },
];

const SOURCE_PULSE = [
  { outlet: "folha", count: 142, share: 9.2, last: "14:33", latest: "Lula veta trecho de MP fiscal e Câmara reage" },
  { outlet: "globo", count: 138, share: 8.9, last: "14:34", latest: "Flávio Bolsonaro confirma pré-candidatura em ato no RJ" },
  { outlet: "g1", count: 156, share: 10.1, last: "14:36", latest: "Caiado e Zema fecham frente do centrão para 2026" },
  { outlet: "estadao", count: 119, share: 7.7, last: "14:29", latest: "Reforma tributária: relator adia votação para 14/05" },
  { outlet: "uol", count: 127, share: 8.2, last: "14:35", latest: "STF retoma julgamento sobre marco temporal" },
  { outlet: "metrop", count: 108, share: 7.0, last: "14:32", latest: "Câmara aprova urgência para projeto das bets" },
  { outlet: "cnn", count: 96, share: 6.2, last: "14:31", latest: "Zema cresce 0,9 p.p. em Minas, diz Quaest" },
  { outlet: "poder", count: 88, share: 5.7, last: "14:30", latest: "Datafolha: rejeição a Flávio sobe para 52%" },
  { outlet: "jovem", count: 71, share: 4.6, last: "14:28", latest: "Renan Santos: \"PL deve fechar com Tarcísio em julho\"" },
  { outlet: "veja", count: 64, share: 4.1, last: "14:24", latest: "Bastidores do PL: Flávio aceita vice de Zema" },
  { outlet: "carta", count: 52, share: 3.4, last: "14:22", latest: "Lula amplia base com governadores do Nordeste" },
  { outlet: "antag", count: 47, share: 3.0, last: "14:19", latest: "Caiado mira ministros do STF em discurso" },
  { outlet: "icl", count: 34, share: 2.2, last: "14:15", latest: "Esquerda articula candidatura única no 1º turno" },
  { outlet: "bdf", count: 28, share: 1.8, last: "14:11", latest: "Movimentos sociais pressionam por reforma agrária" },
  { outlet: "camara", count: 41, share: 2.7, last: "14:35", latest: "Plenário aprova requerimento de urgência (PL 3826/24)" },
  { outlet: "senado", count: 37, share: 2.4, last: "14:33", latest: "CCJ pauta indicação de Pacheco para o TCU" },
  { outlet: "stf", count: 26, share: 1.7, last: "14:30", latest: "Moraes mantém quebra de sigilo em inquérito das milícias" },
  { outlet: "stj", count: 18, share: 1.2, last: "14:18", latest: "Quinta Turma nega habeas a delator da Lava Jato" },
  { outlet: "planalto", count: 22, share: 1.4, last: "14:36", latest: "Lula despacha com Haddad; pacote fiscal segue ao Congresso" },
];

const HEADLINES = [
  { id: 1, outlet: "g1", title: "Datafolha: Lula tem 34%, Flávio Bolsonaro 22% e Zema chega a 13% no 1º turno", summary: "Pesquisa estimulada mostra Lula em queda de 0,6 p.p.; Flávio cresce 1,8 e Zema 0,9. Margem de 2 p.p.", themes: ["Eleições", "Pesquisa"], time: "14:36", urgency: 9.4, sentiment: -0.12, mentions: ["lula", "flavio", "zema"] },
  { id: 2, outlet: "globo", title: "Flávio Bolsonaro oficializa pré-candidatura em ato no Rio com 12 governadores", summary: "Evento na Barra reuniu PL, União Brasil e Republicanos. Tarcísio não compareceu — aliados leem como recado.", themes: ["Eleições", "Direita"], time: "14:34", urgency: 9.1, sentiment: +0.03, mentions: ["flavio"] },
  { id: 3, outlet: "folha", title: "Lula veta trechos da MP fiscal e Câmara articula derrubada já na próxima semana", summary: "Centrão diz ter votos para derrubar 4 dos 7 vetos. Haddad foi à Câmara tentar acordo na manhã desta segunda.", themes: ["Planalto", "Congresso", "Economia"], time: "14:33", urgency: 8.8, sentiment: -0.18, mentions: ["lula"] },
  { id: 4, outlet: "estadao", title: "Caiado e Zema selam frente do centro-direita e prometem chapa única até julho", summary: "Encontro em Goiânia incluiu Ratinho Jr. e ACM Neto. Renan Santos (MBL) participou como observador.", themes: ["Eleições", "Direita"], time: "14:29", urgency: 8.6, sentiment: +0.14, mentions: ["caiado", "zema", "renan"] },
  { id: 5, outlet: "uol", title: "STF retoma julgamento do marco temporal; placar parcial é 4 a 2 contra a tese", summary: "Moraes, Cármen Lúcia, Fachin e Dino votaram contra. Mendonça e Nunes Marques a favor. Voto de Gilmar é decisivo.", themes: ["Justiça", "STF"], time: "14:35", urgency: 8.4, sentiment: -0.05, mentions: [] },
  { id: 6, outlet: "metrop", title: "Câmara aprova urgência do PL das bets por 312 a 96; texto pode ser votado quarta", summary: "Relator manteve alíquota de 18% sobre GGR. Bancada evangélica obstruiu até o último momento.", themes: ["Congresso", "Economia"], time: "14:32", urgency: 8.2, sentiment: +0.08, mentions: [] },
  { id: 7, outlet: "cnn", title: "Quaest em MG: Zema 41%, Pacheco 22%; governador lidera em todas as regiões", summary: "Novo aposta em Zema como dobradinha presidencial se Tarcísio recuar. Rejeição de Zema é a menor: 31%.", themes: ["Eleições", "Pesquisa"], time: "14:31", urgency: 8.1, sentiment: +0.22, mentions: ["zema"] },
  { id: 8, outlet: "poder", title: "Datafolha: rejeição a Flávio Bolsonaro sobe para 52%, maior entre os pré-candidatos", summary: "Lula tem 47% de rejeição (-1), Zema 31% (-2), Caiado 25% e Renan Santos 19%. Indecisos: 7%.", themes: ["Eleições", "Pesquisa"], time: "14:30", urgency: 7.9, sentiment: -0.31, mentions: ["flavio", "lula"] },
  { id: 9, outlet: "jovem", title: "Renan Santos: \"PL deve fechar com Tarcísio em julho; Flávio será vice\"", summary: "Em entrevista ao Pânico, líder do MBL disse que conversa \"está madura\" e que Flávio aceitou recuar.", themes: ["Eleições", "Direita"], time: "14:28", urgency: 7.6, sentiment: -0.04, mentions: ["renan", "flavio"] },
  { id: 10, outlet: "veja", title: "Bastidores: alas do PL pressionam Flávio a aceitar vice de Zema na chapa", summary: "Ciro Nogueira articula. Eduardo Bolsonaro diz que \"não cabe vice da família\" em chapa de oposição.", themes: ["Eleições", "Direita"], time: "14:24", urgency: 7.3, sentiment: -0.09, mentions: ["flavio", "zema"] },
  { id: 11, outlet: "camara", title: "Plenário aprova requerimento de urgência para PL 3826/24 (reforma do IR)", summary: "Texto começa a tramitar com prazo de 45 dias. Líder do governo: \"vitória política importante\".", themes: ["Congresso", "Economia"], time: "14:35", urgency: 7.2, sentiment: +0.11, mentions: [] },
  { id: 12, outlet: "antag", title: "Caiado mira ministros do STF em discurso: \"tempo de garantismo acabou\"", summary: "Governador de Goiás disse que defenderá CPI da Toga se for presidente. Reação imediata na AMB.", themes: ["Justiça", "Eleições"], time: "14:19", urgency: 7.0, sentiment: -0.22, mentions: ["caiado"] },
  { id: 13, outlet: "carta", title: "Lula amplia base com 9 governadores do Nordeste em reunião no Recife", summary: "Reunião selou apoio antecipado. Rui Costa coordenou. Pauta: federalismo fiscal e segurança.", themes: ["Planalto", "Eleições"], time: "14:22", urgency: 6.8, sentiment: +0.18, mentions: ["lula"] },
  { id: 14, outlet: "stf", title: "Moraes mantém quebra de sigilo bancário em inquérito das milícias do RJ", summary: "Decisão monocrática atinge 14 investigados. Defesa promete agravo regimental.", themes: ["Justiça", "STF"], time: "14:30", urgency: 6.7, sentiment: -0.06, mentions: [] },
  { id: 15, outlet: "planalto", title: "Lula despacha com Haddad e envia pacote fiscal ao Congresso ainda hoje", summary: "Texto inclui revisão de gasto tributário e novo arcabouço para fundos setoriais.", themes: ["Planalto", "Economia"], time: "14:36", urgency: 6.6, sentiment: +0.04, mentions: ["lula"] },
  { id: 16, outlet: "senado", title: "CCJ pauta indicação de Pacheco para o TCU; sabatina marcada para 13/05", summary: "Aliados do governo articulam aprovação por 24 a 3. Oposição obstrui.", themes: ["Congresso"], time: "14:33", urgency: 6.4, sentiment: +0.02, mentions: [] },
  { id: 17, outlet: "stj", title: "Quinta Turma nega habeas a delator da Lava Jato; relator: \"perda de objeto\"", summary: "Decisão unânime mantém condenação por organização criminosa.", themes: ["Justiça"], time: "14:18", urgency: 6.0, sentiment: -0.08, mentions: [] },
  { id: 18, outlet: "icl", title: "Esquerda articula candidatura única no 1º turno; PSOL pede legenda própria", summary: "PT defende palanque único; Boulos diz que decisão será em convenção.", themes: ["Eleições", "Esquerda"], time: "14:15", urgency: 5.8, sentiment: +0.06, mentions: ["lula"] },
];

const THEMES = ["Eleições", "Pesquisa", "Justiça", "Congresso", "Planalto", "Economia", "STF", "Direita", "Esquerda", "Segurança"];

const HEAT_GRID = (() => {
  const grid: Record<string, Record<string, number>> = {};
  const focusedOutlets = ["folha", "globo", "g1", "estadao", "uol", "cnn", "metrop", "poder", "jovem", "veja", "carta", "icl"];
  const seededRandom = (seed: number) => {
    let s = seed;
    return () => {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      return (s % 1000) / 1000;
    };
  };
  const rnd = seededRandom(7);
  focusedOutlets.forEach((o) => {
    grid[o] = {};
    THEMES.forEach((th) => {
      let v = rnd() * 0.7;
      if (o === "jovem" && (th === "Eleições" || th === "Direita")) v += 0.25;
      if (o === "antag" && th === "Justiça") v += 0.3;
      if (o === "carta" && th === "Esquerda") v += 0.3;
      if (o === "icl" && th === "Esquerda") v += 0.35;
      if (o === "g1" && th === "Eleições") v += 0.2;
      if (o === "folha" && th === "Planalto") v += 0.18;
      if (o === "globo" && th === "Congresso") v += 0.2;
      if (o === "poder" && th === "Pesquisa") v += 0.3;
      if (o === "metrop" && th === "STF") v += 0.15;
      grid[o][th] = Math.min(1, Number(v.toFixed(2)));
    });
  });
  return { outlets: focusedOutlets, themes: THEMES, grid };
})();

const AGENDA_TODAY = [
  { time: "08:00", organ: "Câmara", title: "Reunião de líderes da base", kind: "meeting", status: "done" as const },
  { time: "09:30", organ: "Senado", title: "Sabatina de Pacheco (TCU) — CCJ", kind: "hearing", status: "done" as const },
  { time: "10:00", organ: "STF", title: "Julgamento — marco temporal (retomada)", kind: "judgment", status: "live" as const },
  { time: "11:15", organ: "Planalto", title: "Despacho com Haddad — pacote fiscal", kind: "meeting", status: "done" as const },
  { time: "14:00", organ: "Câmara", title: "Plenário — votação PL das bets", kind: "session", status: "live" as const },
  { time: "15:30", organ: "STJ", title: "Quinta Turma — habeas Lava Jato", kind: "judgment", status: "next" as const },
  { time: "16:00", organ: "Senado", title: "CPI das Bets — depoimento J. Mendes", kind: "cpi", status: "next" as const },
  { time: "17:30", organ: "Planalto", title: "Encontro com governadores do NE", kind: "meeting", status: "next" as const },
  { time: "19:00", organ: "PL", title: "Ato pré-candidatura — Flávio Bolsonaro (RJ)", kind: "event", status: "next" as const },
];

const TOPIC_TREEMAP = [
  { name: "Eleições", value: 412, color: "#E11D2A" },
  { name: "Pesquisa", value: 187, color: "#F58220" },
  { name: "Congresso", value: 264, color: "#1E5BB8" },
  { name: "Planalto", value: 198, color: "#1B7F4B" },
  { name: "Justiça", value: 221, color: "#7C3AED" },
  { name: "STF", value: 134, color: "#A21CAF" },
  { name: "Economia", value: 176, color: "#0F766E" },
  { name: "Direita", value: 145, color: "#2563EB" },
  { name: "Esquerda", value: 88, color: "#BE123C" },
  { name: "Segurança", value: 62, color: "#B45309" },
];

const SPECTRUM_24H = (() => {
  const hours: string[] = [];
  for (let i = 23; i >= 0; i--) {
    const t = new Date(NOW.getTime() - i * 3600000);
    hours.push(`${String(t.getHours()).padStart(2, "0")}h`);
  }
  const seededRandom = (seed: number) => {
    let s = seed;
    return () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
  };
  const rnd = seededRandom(41);
  const left: number[] = [], center: number[] = [], right: number[] = [];
  hours.forEach(() => {
    const L = 22 + rnd() * 14;
    const C = 42 + rnd() * 12;
    const R = 100 - L - C;
    left.push(Number(L.toFixed(1)));
    center.push(Number(C.toFixed(1)));
    right.push(Number(R.toFixed(1)));
  });
  return { hours, left, center, right };
})();

const TICKER_ITEMS = [
  { tag: "PESQ", text: "Datafolha 1ºT: LULA 34 · FLÁVIO 22 · ZEMA 13 · CAIADO 9 · R.SANTOS 3", tone: "neutral" as const },
  { tag: "STF", text: "Marco temporal — parcial 4×2 CONTRA a tese; Gilmar pede vista", tone: "down" as const },
  { tag: "CAM", text: "PL das BETS — urgência aprovada 312×96; mérito quarta-feira", tone: "up" as const },
  { tag: "PLAN", text: "Pacote fiscal vai ao Congresso ainda hoje; gov diz ter votos", tone: "up" as const },
  { tag: "PL", text: "Flávio oficializa pré-candidatura no RJ — 12 governadores presentes", tone: "neutral" as const },
  { tag: "NOVO", text: "Quaest MG — ZEMA 41 × PACHADO 22 — vantagem em todas as regiões", tone: "up" as const },
  { tag: "UB", text: "Caiado: \"tempo de garantismo acabou\" — reação imediata na AMB", tone: "down" as const },
  { tag: "MBL", text: "Renan Santos: \"PL deve fechar com Tarcísio em julho\"", tone: "neutral" as const },
  { tag: "PT", text: "Lula reúne 9 governadores do NE no Recife; pauta federalismo", tone: "up" as const },
];

export const TERMINAL_FALLBACK_DATA: TerminalData = {
  now: NOW,
  candidates: CANDIDATES,
  outlets: OUTLETS,
  sourcePulse: SOURCE_PULSE,
  headlines: HEADLINES,
  heatGrid: HEAT_GRID,
  agendaToday: AGENDA_TODAY,
  topicTreemap: TOPIC_TREEMAP,
  spectrum24h: SPECTRUM_24H,
  tickerItems: TICKER_ITEMS,
  themes: THEMES,
};

/** Alias for pages that only need the design bundle (no live merge). */
export const TERMINAL_DATA = TERMINAL_FALLBACK_DATA;