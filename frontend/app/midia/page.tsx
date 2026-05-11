"use client";

import { useMemo, useState } from "react";
import ReactECharts from "echarts-for-react";

import { getMediaOverview } from "../../lib/media-overview";
import type { MediaOverview } from "../../lib/media-overview";
import type { Spectrum } from "../../lib/portal-data";

function MidiaPageContent({ data }: { data: MediaOverview }) {
  const [activeTab, setActiveTab] = useState<"clusters" | "vehicles" | "news" | "comparison">("news");
  const [filterSpectrum, setFilterSpectrum] = useState<"all" | Spectrum>("all");

  const filteredVehicles = useMemo(
    () => (filterSpectrum === "all" ? data.vehicles : data.vehicles.filter((vehicle) => vehicle.spectrum === filterSpectrum)),
    [data.vehicles, filterSpectrum],
  );

  const spectrumOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Esquerda", "Centro", "Direita"] },
    xAxis: { type: "category", data: data.comparison.dates },
    yAxis: { type: "value", name: "%" },
    series: [
      { name: "Esquerda", type: "line", data: data.comparison.left, smooth: true, itemStyle: { color: "#e11d48" } },
      { name: "Centro", type: "line", data: data.comparison.center, smooth: true, itemStyle: { color: "#64748b" } },
      { name: "Direita", type: "line", data: data.comparison.right, smooth: true, itemStyle: { color: "#15803d" } },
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
      data: filteredVehicles.map((vehicle) => vehicle.name),
    },
    series: [
      {
        type: "bar",
        data: filteredVehicles.map((vehicle) => ({
          value: vehicle.avgSentiment,
          itemStyle: {
            color: vehicle.avgSentiment > 0.2 ? "#22c55e" : vehicle.avgSentiment < -0.2 ? "#ef4444" : "#94a3b8",
          },
        })),
        label: { show: true, formatter: "{c}" },
      },
    ],
    grid: { left: 120, right: 40, bottom: 30 },
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Mídia</h2>
          <p className="text-neutral-500 text-sm mt-1">Monitoramento de veículos e narrativa com fontes reais</p>
        </div>

        <div className="card p-4 mb-6 bg-neutral-100 border-neutral-200">
          <p className="text-sm text-neutral-700">
            Esta página prioriza veículos jornalísticos. Fontes institucionais como Câmara, Senado e STJ continuam no ticker global,
            mas a análise abaixo usa apenas mídia para evitar distorção de volume.
          </p>
        </div>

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
              {tab === "clusters" ? "Clusters" : tab === "vehicles" ? "Veículos" : tab === "news" ? "Notícias" : "Comparativo"}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-6 flex-wrap">
          {(["all", "left", "center", "right"] as const).map((spectrum) => (
            <button
              key={spectrum}
              onClick={() => setFilterSpectrum(spectrum)}
              className={`px-3 py-1 rounded text-xs font-medium ${
                filterSpectrum === spectrum
                  ? spectrum === "left"
                    ? "bg-red-500 text-white"
                    : spectrum === "center"
                    ? "bg-neutral-500 text-white"
                    : spectrum === "right"
                    ? "bg-green-600 text-white"
                    : "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-600"
              }`}
            >
              {spectrum === "all" ? "Todos" : spectrum === "left" ? "Esquerda" : spectrum === "center" ? "Centro" : "Direita"}
            </button>
          ))}
        </div>

        {activeTab === "clusters" && (
          <div className="space-y-4">
            {data.clusters.map((cluster) => (
              <div key={cluster.id} className="card p-4">
                <div className="flex items-start justify-between mb-2 gap-4">
                  <h3 className="font-semibold text-lg">{cluster.title}</h3>
                  <span className="text-2xl font-bold text-primary-600">{cluster.vehicles}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-2">
                  {cluster.themes.length ? cluster.themes.map((theme) => (
                    <span key={theme} className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">
                      {theme}
                    </span>
                  )) : (
                    <span className="px-2 py-0.5 bg-neutral-100 text-neutral-600 text-xs rounded">Sem tema inferido</span>
                  )}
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
                {filteredVehicles.map((vehicle) => (
                  <div key={vehicle.name} className="flex items-center gap-3">
                    <span className="w-28 text-sm font-medium">{vehicle.name}</span>
                    <div className="flex-1 h-4 bg-neutral-200 rounded-full">
                      <div
                        className={`h-4 rounded-full ${
                          vehicle.spectrum === "left" ? "bg-red-400" : vehicle.spectrum === "right" ? "bg-green-400" : "bg-neutral-400"
                        }`}
                        style={{ width: `${(vehicle.articlesToday / Math.max(1, data.vehicles[0]?.articlesToday ?? 1)) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm w-8 text-right">{vehicle.articlesToday}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Sentimento Médio</h3>
              <ReactECharts option={sentimentByVehicleOption} style={{ height: 320 }} />
            </div>
          </div>
        )}

        {activeTab === "news" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Últimas Notícias</h3>
            <div className="space-y-3">
              {data.news.map((newsItem) => (
                <a
                  key={`${newsItem.vehicle}-${newsItem.url}`}
                  href={newsItem.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-4 p-3 bg-neutral-50 rounded-lg hover:bg-neutral-100"
                >
                  <span className="text-xs text-neutral-400 shrink-0 w-16">{newsItem.time}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{newsItem.title}</p>
                    <span className="text-xs text-neutral-500">{newsItem.vehicle}</span>
                  </div>
                  <div className={`w-3 h-3 rounded-full shrink-0 ${
                    newsItem.sentiment > 0.2 ? "bg-green-500" : newsItem.sentiment < -0.2 ? "bg-red-500" : "bg-neutral-400"
                  }`} title={`Sentimento: ${newsItem.sentiment > 0 ? "+" : ""}${newsItem.sentiment}`} />
                </a>
              ))}
            </div>
          </div>
        )}

        {activeTab === "comparison" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Cobertura por Espectro</h3>
            <ReactECharts option={spectrumOption} style={{ height: 300 }} />
            <p className="text-xs text-neutral-400 mt-4 text-center">
              Distribuição derivada das fontes monitoradas no agregador ao vivo
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default async function MidiaPage() {
  const data = await getMediaOverview();
  return <MidiaPageContent data={data} />;
}
