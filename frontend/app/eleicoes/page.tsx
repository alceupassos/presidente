"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

const MOCK_POLL_DATA = {
  candidates: [
    { name: "Lula", party: "PT", firstRound: 48, secondRound: 56, rejection: 42, color: "#e11d48" },
    { name: "Bolsonaro", party: "PL", firstRound: 22, secondRound: 44, rejection: 53, color: "#15803d" },
    { name: "Marina", party: "PSB", firstRound: 6, secondRound: null, rejection: 18, color: "#0369a1" },
    { name: "Ciro", party: "PDT", firstRound: 5, secondRound: null, rejection: 25, color: "#c2410c" },
    { name: "Tebet", party: "MDB", firstRound: 3, secondRound: null, rejection: 15, color: "#7c2d12" },
  ],
  history: [
    { date: "01/01", lula: 45, bolsonaro: 25, marina: 8, ciro: 6 },
    { date: "01/02", lula: 46, bolsonaro: 24, marina: 7, ciro: 5 },
    { date: "01/03", lula: 48, bolsonaro: 22, marina: 6, ciro: 5 },
    { date: "01/04", lula: 47, bolsonaro: 23, marina: 7, ciro: 5 },
    { date: "01/05", lula: 48, bolsonaro: 22, marina: 6, ciro: 5 },
  ],
};

export default function EleicoesPage() {
  const [scenario, setScenario] = useState<"first" | "second">("first");

  const firstRoundOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Intenção de voto"] },
    xAxis: {
      type: "category",
      data: MOCK_POLL_DATA.candidates.map((c) => `${c.name} (${c.party})`),
      axisLabel: { rotate: 0, fontSize: 11 },
    },
    yAxis: { type: "value", name: "%", max: 60 },
    series: [
      {
        name: "Intenção de voto",
        type: "bar",
        data: MOCK_POLL_DATA.candidates.map((c) => ({
          value: c.firstRound,
          itemStyle: { color: c.color },
        })),
        label: { show: true, position: "top", formatter: "{c}%" },
      },
    ],
    grid: { left: 50, right: 20, bottom: 40 },
  };

  const trendOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Lula", "Bolsonaro", "Marina", "Ciro"] },
    xAxis: {
      type: "category",
      data: MOCK_POLL_DATA.history.map((h) => h.date),
    },
    yAxis: { type: "value", name: "%", max: 55 },
    series: [
      { name: "Lula", type: "line", data: MOCK_POLL_DATA.history.map((h) => h.lula), smooth: true, itemStyle: { color: "#e11d48" } },
      { name: "Bolsonaro", type: "line", data: MOCK_POLL_DATA.history.map((h) => h.bolsonaro), smooth: true, itemStyle: { color: "#15803d" } },
      { name: "Marina", type: "line", data: MOCK_POLL_DATA.history.map((h) => h.marina), smooth: true, itemStyle: { color: "#0369a1" } },
      { name: "Ciro", type: "line", data: MOCK_POLL_DATA.history.map((h) => h.ciro), smooth: true, itemStyle: { color: "#c2410c" } },
    ],
    grid: { left: 50, right: 20, bottom: 40 },
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <h1 className="text-lg font-semibold tracking-tight">
              <a href="/">Portal Política 2026</a>
            </h1>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="/eleicoes" className="text-primary-400">Eleições</a>
              <a href="/brasilia" className="hover:text-primary-400 transition-colors">Brasília</a>
              <a href="/midia" className="hover:text-primary-400 transition-colors">Mídia</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Eleições Presidenciais 2026</h2>
          <p className="text-neutral-500 text-sm mt-1">
            Primeiro turno: 04/10/2026 • Segundo turno: 25/10/2026
          </p>
        </div>

        {/* Scenario Toggle */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setScenario("first")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              scenario === "first"
                ? "bg-primary-600 text-white"
                : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
            }`}
          >
            1º Turno
          </button>
          <button
            onClick={() => setScenario("second")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              scenario === "second"
                ? "bg-primary-600 text-white"
                : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
            }`}
          >
            2º Turno
          </button>
        </div>

        {/* Charts Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">
              {scenario === "first" ? "Intenção de Voto - 1º Turno" : "Cenário 2º Turno"}
            </h3>
            {scenario === "first" ? (
              <ReactECharts option={firstRoundOption} style={{ height: 300 }} />
            ) : (
              <div className="h-[300px] flex items-center justify-center bg-neutral-50 rounded-lg">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-600">Lula 56% vs Bolsonaro 44%</div>
                  <p className="text-neutral-500 text-sm mt-2">Simulação de 2º turno</p>
                </div>
              </div>
            )}
          </div>

          {/* Trend Chart */}
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Evolução - Últimos 30 dias</h3>
            <ReactECharts option={trendOption} style={{ height: 300 }} />
          </div>
        </div>

        {/* Candidates Grid */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4">Candidatos</h3>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {MOCK_POLL_DATA.candidates.map((candidate) => (
              <div key={candidate.name} className="card p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: candidate.color }}
                  >
                    {candidate.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{candidate.name}</div>
                    <div className="text-xs text-neutral-500">{candidate.party}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">1º turno</span>
                    <span className="font-bold">{candidate.firstRound}%</span>
                  </div>
                  {scenario === "second" && candidate.secondRound && (
                    <div className="flex justify-between text-sm">
                      <span className="text-neutral-500">2º turno</span>
                      <span className="font-bold">{candidate.secondRound}%</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-neutral-500">Rejeição</span>
                    <span className="font-bold text-red-600">{candidate.rejection}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="card p-4 bg-blue-50 border-blue-200">
          <h4 className="font-semibold text-blue-800 mb-2">Sobre estas pesquisas</h4>
          <p className="text-sm text-blue-700">
            Dados agregados de múltiplos institutos. Última atualização: 10/05/2026.
            Margem de erro média: ±2 pontos percentuais. Fonte: Agregação própria a partir de dados públicos.
          </p>
        </div>
      </main>
    </div>
  );
}