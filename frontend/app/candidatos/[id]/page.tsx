"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

const MOCK_CANDIDATE = {
  id: "lula",
  name: "Lula",
  fullName: "Luiz Inácio Lula da Silva",
  party: "PT",
  state: "SP",
  photo: null,
  bio: "Ex-metalúrgico, foi presidente do Brasil de 2003 a 2010. Candidato à Presidência em 2026 pelo PT.",
  status: "Pré-candidato",
  spectrum: "left" as const,
  currentPolling: 48,
  rejection: 42,
  potential: 12,
  consolidation: 65,
  themes: ["Economia", "Saúde", "Educação", "Reforma Agrária"],
  evolution: [
    { date: "01/01", polling: 45, rejection: 45 },
    { date: "15/01", polling: 46, rejection: 44 },
    { date: "01/02", polling: 47, rejection: 43 },
    { date: "15/02", polling: 48, rejection: 42 },
    { date: "01/03", polling: 47, rejection: 43 },
    { date: "15/03", polling: 48, rejection: 42 },
  ],
  mediaCoverage: {
    positive: 42,
    neutral: 35,
    negative: 23,
  },
  socialMetrics: {
    followers: 12800000,
    engagement: 4.2,
    postsThisWeek: 23,
  },
  allies: ["PT", "PSB", "PCdoB", "Rede"],
  critics: ["Bolsonaro", "Tebet"],
};

export default function CandidatePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "polls" | "media" | "social">("overview");
  const candidate = MOCK_CANDIDATE;

  const pollingOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Intenção de voto", "Rejeição"] },
    xAxis: { type: "category", data: candidate.evolution.map((e) => e.date) },
    yAxis: { type: "value", name: "%", max: 60 },
    series: [
      { name: "Intenção de voto", type: "line", data: candidate.evolution.map((e) => e.polling), smooth: true, itemStyle: { color: "#e11d48" } },
      { name: "Rejeição", type: "line", data: candidate.evolution.map((e) => e.rejection), smooth: true, itemStyle: { color: "#64748b" } },
    ],
    grid: { left: 50, right: 20, bottom: 30 },
  };

  const mediaOption = {
    tooltip: { trigger: "item" },
    series: [
      {
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          { value: candidate.mediaCoverage.positive, name: "Positiva", itemStyle: { color: "#22c55e" } },
          { value: candidate.mediaCoverage.neutral, name: "Neutra", itemStyle: { color: "#94a3b8" } },
          { value: candidate.mediaCoverage.negative, name: "Negativa", itemStyle: { color: "#ef4444" } },
        ],
        label: { formatter: "{b}: {d}%" },
      },
    ],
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
        {/* Candidate Header */}
        <div className="flex items-start gap-6 mb-8">
          <div className="w-24 h-24 rounded-full bg-primary-600 flex items-center justify-center text-white text-3xl font-bold">
            {candidate.name[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold">{candidate.name}</h2>
              <span className="px-2 py-0.5 bg-primary-100 text-primary-700 text-xs font-medium rounded">
                {candidate.party}
              </span>
              <span className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                {candidate.state}
              </span>
            </div>
            <p className="text-neutral-600 mb-2">{candidate.fullName}</p>
            <p className="text-sm text-neutral-500 max-w-2xl">{candidate.bio}</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-primary-600">{candidate.currentPolling}%</div>
            <div className="text-sm text-neutral-500">Intenção de voto</div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card p-4">
            <span className="text-sm text-neutral-500">Intenção de voto</span>
            <div className="text-2xl font-bold text-primary-600">{candidate.currentPolling}%</div>
          </div>
          <div className="card p-4">
            <span className="text-sm text-neutral-500">Rejeição</span>
            <div className="text-2xl font-bold text-red-600">{candidate.rejection}%</div>
          </div>
          <div className="card p-4">
            <span className="text-sm text-neutral-500">Potencial</span>
            <div className="text-2xl font-bold text-blue-600">{candidate.potential}%</div>
          </div>
          <div className="card p-4">
            <span className="text-sm text-neutral-500">Consolidação</span>
            <div className="text-2xl font-bold text-green-600">{candidate.consolidation}%</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-neutral-200">
          {(["overview", "polls", "media", "social"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-neutral-500 hover:text-neutral-700"
              }`}
            >
              {tab === "overview" ? "Visão Geral" : tab === "polls" ? "Pesquisas" : tab === "media" ? "Mídia" : "Redes"}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Evolução Recente</h3>
              <ReactECharts option={pollingOption} style={{ height: 250 }} />
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Cobertura por Espectro</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Esquerda</span>
                    <span className="font-medium">42%</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full">
                    <div className="h-2 bg-primary-500 rounded-full" style={{ width: "42%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Centro</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full">
                    <div className="h-2 bg-neutral-400 rounded-full" style={{ width: "35%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Direita</span>
                    <span className="font-medium">23%</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full">
                    <div className="h-2 bg-red-500 rounded-full" style={{ width: "23%" }} />
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <h4 className="text-sm font-medium text-neutral-700 mb-2">Temas Associados</h4>
                <div className="flex flex-wrap gap-2">
                  {candidate.themes.map((theme) => (
                    <span key={theme} className="px-2 py-1 bg-neutral-100 text-neutral-700 text-xs rounded">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "polls" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Histórico de Pesquisas</h3>
            <ReactECharts option={pollingOption} style={{ height: 300 }} />
            <p className="text-xs text-neutral-400 mt-4">
              Dados agregados de múltiplos institutos. Última atualização: 10/05/2026.
            </p>
          </div>
        )}

        {activeTab === "media" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Tom da Cobertura</h3>
              <ReactECharts option={mediaOption} style={{ height: 250 }} />
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Aliados e Críticos</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-green-700 mb-2">Aliados</h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.allies.map((ally) => (
                      <span key={ally} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                        {ally}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-red-700 mb-2">Críticos</h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.critics.map((critic) => (
                      <span key={critic} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                        {critic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "social" && (
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-2">Seguidores</h3>
              <div className="text-3xl font-bold text-primary-600">
                {(candidate.socialMetrics.followers / 1000000).toFixed(1)}M
              </div>
              <p className="text-sm text-neutral-500">no X/Twitter</p>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-2">Engajamento</h3>
              <div className="text-3xl font-bold text-blue-600">
                {candidate.socialMetrics.engagement}%
              </div>
              <p className="text-sm text-neutral-500">taxa média</p>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-2">Posts</h3>
              <div className="text-3xl font-bold text-green-600">
                {candidate.socialMetrics.postsThisWeek}
              </div>
              <p className="text-sm text-neutral-500">esta semana</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}