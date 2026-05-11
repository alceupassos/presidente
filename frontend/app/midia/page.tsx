"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

const MOCK_NEWS_CLUSTERS = [
  { id: 1, title: "Reforma Tributária avança na Câmara", vehicles: 28, sentiment: 0.65, themes: ["Economia", "Política"] },
  { id: 2, title: "CPI das Bets convoca ministro da Fazenda", vehicles: 22, sentiment: -0.2, themes: ["Parlamentar", "Economia"] },
  { id: 3, title: "Pesquisa eleitoral: Lula 48%, Bolsonaro 22%", vehicles: 45, sentiment: 0.1, themes: ["Eleições", "Pesquisas"] },
  { id: 4, title: "STJ nega habeas corpus a investigados", vehicles: 18, sentiment: -0.4, themes: ["Judiciário", "Lava Jato"] },
];

const MOCK_VEHICLES = [
  { name: "Folha", spectrum: "center", articlesToday: 34, avgSentiment: 0.1 },
  { name: "Estadão", spectrum: "center", articlesToday: 28, avgSentiment: 0.05 },
  { name: "G1", spectrum: "center", articlesToday: 56, avgSentiment: 0.15 },
  { name: "247", spectrum: "left", articlesToday: 23, avgSentiment: 0.6 },
  { name: "Oeste", spectrum: "right", articlesToday: 15, avgSentiment: -0.5 },
  { name: "Gazeta", spectrum: "right", articlesToday: 18, avgSentiment: -0.3 },
];

const MOCK_NEWS = [
  { time: "14:32", vehicle: "Folha", title: "Reforma Tributária pode ser votada em duas semanas", sentiment: 0.3 },
  { time: "14:15", vehicle: "G1", title: "Ministro nega irregularidades em programa social", sentiment: 0.5 },
  { time: "13:48", vehicle: "247", title: "Governo consegue votes para aprobar matéria", sentiment: 0.7 },
  { time: "13:22", vehicle: "Estadão", title: "Oposição critica manqueira no controle de gastos", sentiment: -0.4 },
  { time: "12:55", vehicle: "Oeste", title: "Escândalo: novos documentos revelam participação", sentiment: -0.8 },
];

const MOCK_COMPARISON = {
  dates: ["01/05", "02/05", "03/05", "04/05", "05/05", "06/05", "07/05"],
  left: [42, 45, 43, 48, 46, 44, 45],
  center: [35, 33, 36, 34, 35, 37, 36],
  right: [23, 22, 21, 18, 19, 19, 19],
};

export default function MidiaPage() {
  const [activeTab, setActiveTab] = useState<"clusters" | "vehicles" | "news" | "comparison">("clusters");
  const [filterSpectrum, setFilterSpectrum] = useState<string>("all");

  const spectrumOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Esquerda", "Centro", "Direita"] },
    xAxis: { type: "category", data: MOCK_COMPARISON.dates },
    yAxis: { type: "value", name: "%" },
    series: [
      { name: "Esquerda", type: "line", data: MOCK_COMPARISON.left, smooth: true, itemStyle: { color: "#e11d48" } },
      { name: "Centro", type: "line", data: MOCK_COMPARISON.center, smooth: true, itemStyle: { color: "#64748b" } },
      { name: "Direita", type: "line", data: MOCK_COMPARISON.right, smooth: true, itemStyle: { color: "#15803d" } },
    ],
    grid: { left: 50, right: 20, bottom: 30 },
  };

  const sentimentByVehicleOption = {
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "value",
      min: -1,
      max: 1,
      name: "Sentimento",
    },
    yAxis: {
      type: "category",
      data: MOCK_VEHICLES.map((v) => v.name),
    },
    series: [
      {
        type: "bar",
        data: MOCK_VEHICLES.map((v) => ({
          value: v.avgSentiment,
          itemStyle: {
            color: v.avgSentiment > 0.2 ? "#22c55e" : v.avgSentiment < -0.2 ? "#ef4444" : "#94a3b8",
          },
        })),
        label: { show: true, formatter: "{c}" },
      },
    ],
    grid: { left: 100, right: 40, bottom: 30 },
  };

  const filteredVehicles = filterSpectrum === "all" ? MOCK_VEHICLES : MOCK_VEHICLES.filter((v) => v.spectrum === filterSpectrum);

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
              <a href="/eleicoes" className="hover:text-primary-400 transition-colors">Eleições</a>
              <a href="/brasilia" className="hover:text-primary-400 transition-colors">Brasília</a>
              <a href="/midia" className="text-primary-400">Mídia</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Mídia</h2>
          <p className="text-neutral-500 text-sm mt-1">Monitoramento de veículos e narrativa</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["clusters", "vehicles", "news", "comparison"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
              }`}
            >
              {tab === "clusters" ? "Cluteres" : tab === "vehicles" ? "Veículos" : tab === "news" ? "Notícias" : "Comparativo"}
            </button>
          ))}
        </div>

        {/* Filter by Spectrum */}
        <div className="flex gap-2 mb-6">
          {(["all", "left", "center", "right"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterSpectrum(s)}
              className={`px-3 py-1 rounded text-xs font-medium ${
                filterSpectrum === s
                  ? s === "left" ? "bg-red-500 text-white" : s === "center" ? "bg-neutral-500 text-white" : s === "right" ? "bg-green-600 text-white" : "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {s === "all" ? "Todos" : s === "left" ? "Esquerda" : s === "center" ? "Centro" : "Direita"}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "clusters" && (
          <div className="space-y-4">
            {MOCK_NEWS_CLUSTERS.map((cluster) => (
              <div key={cluster.id} className="card p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{cluster.title}</h3>
                  <span className="text-2xl font-bold text-primary-600">{cluster.vehicles}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {cluster.themes.map((theme) => (
                    <span key={theme} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                      {theme}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-500">Sentimento:</span>
                  <div className="flex-1 h-2 bg-neutral-200 rounded-full max-w-[200px]">
                    <div
                      className={`h-2 rounded-full ${
                        cluster.sentiment > 0 ? "bg-green-500" : cluster.sentiment < 0 ? "bg-red-500" : "bg-neutral-400"
                      }`}
                      style={{ width: `${Math.abs(cluster.sentiment) * 100}%`, marginLeft: cluster.sentiment < 0 ? "auto" : 0 }}
                    />
                  </div>
                  <span className={`text-xs font-medium ${cluster.sentiment > 0 ? "text-green-600" : cluster.sentiment < 0 ? "text-red-600" : "text-neutral-500"}`}>
                    {cluster.sentiment > 0 ? "+" : ""}{cluster.sentiment.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "vehicles" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Volume por Veículo</h3>
              <div className="space-y-3">
                {filteredVehicles.map((v) => (
                  <div key={v.name} className="flex items-center gap-3">
                    <span className="w-16 text-sm font-medium">{v.name}</span>
                    <div className="flex-1 h-4 bg-neutral-200 rounded-full">
                      <div
                        className={`h-4 rounded-full ${
                          v.spectrum === "left" ? "bg-red-400" : v.spectrum === "right" ? "bg-green-400" : "bg-neutral-400"
                        }`}
                        style={{ width: `${(v.articlesToday / 60) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm w-8 text-right">{v.articlesToday}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Sentimento Médio</h3>
              <ReactECharts option={sentimentByVehicleOption} style={{ height: 250 }} />
            </div>
          </div>
        )}

        {activeTab === "news" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Últimas Notícias</h3>
            <div className="space-y-3">
              {MOCK_NEWS.map((news, i) => (
                <div key={i} className="flex gap-4 p-3 bg-neutral-50 rounded-lg">
                  <span className="text-xs text-neutral-400 shrink-0 w-12">{news.time}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{news.title}</p>
                    <span className="text-xs text-neutral-500">{news.vehicle}</span>
                  </div>
                  <div className={`w-3 h-3 rounded-full shrink-0 ${
                    news.sentiment > 0.2 ? "bg-green-500" : news.sentiment < -0.2 ? "bg-red-500" : "bg-neutral-400"
                  }`} title={`Sentimento: ${news.sentiment > 0 ? "+" : ""}${news.sentiment}`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "comparison" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Cobertura por Espectro (7 dias)</h3>
            <ReactECharts option={spectrumOption} style={{ height: 300 }} />
            <p className="text-xs text-neutral-400 mt-4 text-center">
              Percentual de cobertura por espectro ideológico dos veículos monitorados
            </p>
          </div>
        )}
      </main>
    </div>
  );
}