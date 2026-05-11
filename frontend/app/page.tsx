"use client";

import { useState } from "react";

const MOCK_TICKER_ITEMS = [
  "STJ julga recurso de réu da Lava Jato",
  "Câmara aprova projeto de lei sobre economia",
  "Senado inicia sabatina de ministro",
  "Pesquisa Datafolha: Lula 48%, Bolsonaro 22%",
  "Planalto anuncia novo programa social",
  "STF suspende votação sobre Orçamento",
];

const MOCK_KPI_CARDS = [
  { label: "Intenção de voto (Lula)", value: "48%", trend: "+2pp", positive: true },
  { label: "Intenção de voto (Bolsonaro)", value: "22%", trend: "-1pp", positive: false },
  { label: "Aprovação do governo", value: "58%", trend: "+3pp", positive: true },
  { label: "Votações hoje (Câmara)", value: "12", trend: null, positive: null },
];

const MOCK_INSTITUTION_CARDS = [
  { organ: "STJ", label: "Judicial", count: 8, lastUpdate: "14:32" },
  { organ: "Câmara", label: "Legislativo", count: 12, lastUpdate: "14:45" },
  { organ: "Senado", label: "Legislativo", count: 5, lastUpdate: "14:20" },
  { organ: "Planalto", label: "Executivo", count: 15, lastUpdate: "14:50" },
];

export default function HomePage() {
  const [tickerPosition, setTickerPosition] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-neutral-900 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <h1 className="text-lg font-semibold tracking-tight">
              Portal Política 2026
            </h1>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="/eleicoes" className="hover:text-primary-400 transition-colors">Eleições</a>
              <a href="/brasilia" className="hover:text-primary-400 transition-colors">Brasília</a>
              <a href="/midia" className="hover:text-primary-400 transition-colors">Mídia</a>
              <a href="/redes" className="hover:text-primary-400 transition-colors">Redes</a>
            </nav>
          </div>
        </div>

        {/* Ticker */}
        <div className="bg-primary-700 py-1.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-8">
            <span className="text-xs font-semibold uppercase shrink-0">Agora</span>
            <div className="ticker flex-1">
              <div
                className="ticker-content text-sm"
                style={{ animation: `ticker 30s linear infinite` }}
              >
                {MOCK_TICKER_ITEMS.join(" • ")}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* KPI Cards */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-neutral-500 uppercase mb-3">
            Termômetro do Dia
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {MOCK_KPI_CARDS.map((kpi) => (
              <div key={kpi.label} className="kpi-card">
                <span className="text-sm text-neutral-500">{kpi.label}</span>
                <div className="flex items-end gap-2">
                  <span className="text-2xl font-bold">{kpi.value}</span>
                  {kpi.trend && (
                    <span
                      className={`text-sm ${
                        kpi.positive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {kpi.trend}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Two Column Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Column */}
          <div className="md:col-span-2 space-y-6">
            {/* Brasil Agora */}
            <section className="card p-4">
              <h2 className="text-lg font-semibold mb-4">Brasil Agora</h2>
              <div className="grid grid-cols-2 gap-3">
                {MOCK_INSTITUTION_CARDS.map((inst) => (
                  <div
                    key={inst.organ}
                    className="p-3 bg-neutral-50 rounded-lg border border-neutral-100"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">{inst.organ}</span>
                      <span className="text-xs text-neutral-400">{inst.lastUpdate}</span>
                    </div>
                    <div className="text-2xl font-bold text-primary-600">{inst.count}</div>
                    <div className="text-xs text-neutral-500">{inst.label}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Eleições 2026 */}
            <section className="card p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Eleições 2026</h2>
                <a href="/eleicoes" className="text-sm text-primary-600 hover:underline">
                  Ver mais →
                </a>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                      L
                    </div>
                    <div>
                      <div className="font-medium">Lula</div>
                      <div className="text-xs text-neutral-500">PT • Em eventual 2º turno</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-primary-600">48%</div>
                    <div className="text-xs text-green-600">+2pp</div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold">
                      B
                    </div>
                    <div>
                      <div className="font-medium">Bolsonaro</div>
                      <div className="text-xs text-neutral-500">PL • Em eventual 2º turno</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-red-600">22%</div>
                    <div className="text-xs text-red-600">-1pp</div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-neutral-400 mt-3">
                Última atualização: 10/05/2026 14:00 • Fonte: Agregação própria
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Agenda */}
            <section className="card p-4">
              <h2 className="text-lg font-semibold mb-3">Agenda de Hoje</h2>
              <div className="space-y-2 text-sm">
                <div className="p-2 border-l-2 border-primary-500">
                  <div className="font-medium">14:00</div>
                  <div className="text-neutral-600">STF - Julgamento de recurso</div>
                </div>
                <div className="p-2 border-l-2 border-neutral-300">
                  <div className="font-medium">15:00</div>
                  <div className="text-neutral-600">Câmara - Sessão plenária</div>
                </div>
                <div className="p-2 border-l-2 border-neutral-300">
                  <div className="font-medium">16:00</div>
                  <div className="text-neutral-600">Senado - Sessão deliberativa</div>
                </div>
              </div>
            </section>

            {/* Temas em Alta */}
            <section className="card p-4">
              <h2 className="text-lg font-semibold mb-3">Temas em Alta</h2>
              <div className="flex flex-wrap gap-2">
                {["Economia", "Reforma Tributária", "Saúde", "Educação", "Segurança"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </section>

            {/* Leia em 2 min */}
            <section className="card p-4">
              <h2 className="text-lg font-semibold mb-3">Resumo do Dia</h2>
              <div className="space-y-3 text-sm">
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">STJ aprova</span>{" "}
                  habeas corpus para investigados na Operação Lava Jato.
                </p>
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Câmara vota</span>{" "}
                  projeto de reforma tributária em primeiro turno.
                </p>
                <p className="text-neutral-600">
                  <span className="font-semibold text-neutral-900">Pesquisa Datafolha</span>{" "}
                  mostra estabilidade na corrida presidencial.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-sm">
            <p>Portal Política 2026 — Dados atualizados automaticamente</p>
            <p className="mt-1">Fontes: TSE, Câmara dos Deputados, Senado, STJ, Palácio do Planalto</p>
          </div>
        </div>
      </footer>
    </div>
  );
}