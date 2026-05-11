"use client";

import ReactECharts from "echarts-for-react";

import type { HomeOverviewData } from "../../lib/home-overview";

function themeColor(kind: "institutional" | "media") {
  return kind === "institutional" ? "#f59e0b" : "#2563eb";
}

export default function HomeDashboard({ data }: { data: HomeOverviewData }) {
  const heatSources = Array.from(new Set(data.heatmap.map((cell) => cell.source)));
  const heatThemes = Array.from(new Set(data.heatmap.map((cell) => cell.theme)));

  const heatSeries = data.heatmap.map((cell) => [
    heatSources.indexOf(cell.source),
    heatThemes.indexOf(cell.theme),
    cell.value,
  ]);

  const sourceOption = {
    tooltip: { trigger: "axis" },
    xAxis: { type: "value", name: "participação %" },
    yAxis: {
      type: "category",
      data: data.sourcePulse.slice(0, 10).map((item) => item.source),
    },
    series: [
      {
        type: "bar",
        data: data.sourcePulse.slice(0, 10).map((item) => ({
          value: item.share,
          itemStyle: { color: themeColor(item.kind) },
        })),
        label: { show: true, position: "right", formatter: "{c}%" },
      },
    ],
    grid: { left: 120, right: 40, bottom: 24, top: 20 },
  };

  const heatmapOption = {
    tooltip: { position: "top" },
    xAxis: {
      type: "category",
      data: heatSources,
      axisLabel: { rotate: 20, fontSize: 11 },
    },
    yAxis: {
      type: "category",
      data: heatThemes,
    },
    visualMap: {
      min: 0,
      max: Math.max(1, ...data.heatmap.map((cell) => cell.value)),
      calculable: true,
      orient: "horizontal",
      left: "center",
      bottom: 0,
      inRange: {
        color: ["#f3f4f6", "#93c5fd", "#2563eb", "#0f172a"],
      },
    },
    series: [
      {
        type: "heatmap",
        data: heatSeries,
        label: { show: true },
      },
    ],
    grid: { left: 90, right: 20, top: 20, bottom: 60 },
  };

  const topicTreemapOption = {
    tooltip: { trigger: "item" },
    series: [
      {
        type: "treemap",
        roam: false,
        breadcrumb: { show: false },
        nodeClick: false,
        label: { show: true, formatter: "{b}" },
        data: data.topicTreemap.slice(0, 10).map((item, index) => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: ["#1d4ed8", "#0f766e", "#7c3aed", "#b45309", "#be123c"][index % 5],
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-8">
        <section className="hero-surface overflow-hidden">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 p-5 md:p-7">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-sky-100">
                Atualização ao vivo
              </div>
              <h1 className="mt-4 text-3xl md:text-5xl font-semibold text-white leading-tight">
                Radar político com leitura rápida, calor temático e fluxo de fontes.
              </h1>
              <p className="mt-4 max-w-2xl text-sm md:text-base text-sky-100/90 leading-7">
                Em vez de números soltos, a home agora mostra pressão de cobertura, mapa de calor das pautas e uma fila de leitura priorizada por urgência.
              </p>
              <div className="mt-6 text-xs text-sky-100/70">
                Atualizado em {data.generatedAt}
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {data.metrics.map((metric) => (
                <div key={metric.label} className="hero-metric">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-sky-100/70">{metric.label}</div>
                  <div className="mt-3 text-2xl md:text-3xl font-semibold text-white">{metric.value}</div>
                  <div className="mt-2 text-sm text-sky-100/80">{metric.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid xl:grid-cols-[1.3fr_0.7fr] gap-6">
          <div className="card p-4 md:p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg md:text-xl font-semibold text-neutral-900">Fila quente</h2>
                <p className="text-sm text-neutral-500">Leitura priorizada por recência e intensidade do tema</p>
              </div>
              <a href="/midia" className="text-sm text-primary-600 hover:underline">Abrir mídia</a>
            </div>
            <div className="space-y-3">
              {data.headlines.slice(0, 8).map((item, index) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="news-rank-row"
                >
                  <div className="news-rank-index">{index + 1}</div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className="text-xs font-medium text-neutral-500">{item.source}</span>
                      <span className="text-xs text-neutral-400">{item.publishedAt}</span>
                      {item.themes.map((theme) => (
                        <span key={theme} className="news-chip">{theme}</span>
                      ))}
                    </div>
                    <div className="font-medium text-neutral-900 leading-6">{item.title}</div>
                    {item.summary ? (
                      <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{item.summary}</p>
                    ) : null}
                  </div>
                  <div className="news-rank-score">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-neutral-400">Urgência</span>
                    <strong>{item.urgency.toFixed(1)}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card p-4 md:p-5">
              <h2 className="text-lg md:text-xl font-semibold text-neutral-900 mb-2">Mapa de notícia quente</h2>
              <p className="text-sm text-neutral-500 mb-4">Peso relativo dos temas em circulação agora</p>
              <ReactECharts option={topicTreemapOption} style={{ height: 320 }} />
            </div>
            <div className="card p-4 md:p-5">
              <h2 className="text-lg md:text-xl font-semibold text-neutral-900 mb-2">Leitura do fluxo</h2>
              <p className="text-sm text-neutral-500 mb-4">Cada barra mostra quanto do radar total vem de cada origem</p>
              <ReactECharts option={sourceOption} style={{ height: 360 }} />
            </div>
          </div>
        </section>

        <section className="grid xl:grid-cols-[0.95fr_1.05fr] gap-6">
          <div className="card p-4 md:p-5">
            <h2 className="text-lg md:text-xl font-semibold text-neutral-900 mb-2">Painel de fontes</h2>
            <p className="text-sm text-neutral-500 mb-4">Volume, peso relativo e último sinal de cada grupo monitorado</p>
            <div className="space-y-3">
              {data.sourcePulse.slice(0, 12).map((source) => (
                <div key={source.source} className="source-row">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-neutral-900">{source.source}</span>
                      <span className={`source-kind ${source.kind === "institutional" ? "source-kind-institutional" : "source-kind-media"}`}>
                        {source.kind === "institutional" ? "oficial" : "mídia"}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-neutral-500">{source.lastUpdate}</div>
                    <div className="mt-2 source-bar-track">
                      <div className="source-bar-fill" style={{ width: `${Math.min(100, source.share * 2.4)}%`, backgroundColor: themeColor(source.kind) }} />
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xl font-semibold text-neutral-900">{source.count}</div>
                    <div className="text-xs text-neutral-500">{source.share}% do fluxo</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-4 md:p-5">
            <h2 className="text-lg md:text-xl font-semibold text-neutral-900 mb-2">Matriz de calor</h2>
            <p className="text-sm text-neutral-500 mb-4">Quais temas estão mais acesos em quais fontes agora</p>
            <ReactECharts option={heatmapOption} style={{ height: 420 }} />
          </div>
        </section>
      </main>
    </div>
  );
}
