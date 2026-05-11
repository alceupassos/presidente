"use client";

import ReactECharts from "echarts-for-react";

import { getElectionsOverview } from "../../lib/elections-overview";

function ElectionsContent({ data }: { data: Awaited<ReturnType<typeof getElectionsOverview>> }) {
  const barOption = {
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: data.candidates.map((candidate) => `${candidate.name} (${candidate.party})`),
      axisLabel: { rotate: 15, fontSize: 11 },
    },
    yAxis: { type: "value", name: "Menções" },
    series: [
      {
        type: "bar",
        data: data.candidates.map((candidate) => ({
          value: candidate.mentions,
          itemStyle: { color: candidate.color },
        })),
        label: { show: true, position: "top" },
      },
    ],
    grid: { left: 50, right: 20, bottom: 60 },
  };

  const sentimentOption = {
    tooltip: { trigger: "axis" },
    xAxis: { type: "value", min: -1, max: 1, name: "Sentimento" },
    yAxis: { type: "category", data: data.candidates.map((candidate) => candidate.name) },
    series: [
      {
        type: "bar",
        data: data.candidates.map((candidate) => ({
          value: candidate.sentiment,
          itemStyle: {
            color: candidate.sentiment > 0.2 ? "#22c55e" : candidate.sentiment < -0.2 ? "#ef4444" : "#94a3b8",
          },
        })),
        label: { show: true, formatter: "{c}" },
      },
    ],
    grid: { left: 100, right: 30, bottom: 40 },
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Eleições 2026</h2>
          <p className="text-neutral-500 text-sm mt-1">Cobertura eleitoral baseada em menções reais da mídia monitorada</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Volume de cobertura</h3>
            <ReactECharts option={barOption} style={{ height: 320 }} />
          </div>
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Sentimento médio da cobertura</h3>
            <ReactECharts option={sentimentOption} style={{ height: 320 }} />
          </div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {data.candidates.map((candidate) => (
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
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Menções</span>
                  <span className="font-bold">{candidate.mentions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Participação</span>
                  <span className="font-bold">{candidate.share}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Sentimento</span>
                  <span className="font-bold">{candidate.sentiment > 0 ? "+" : ""}{candidate.sentiment}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card p-4">
          <h3 className="text-lg font-semibold mb-4">Manchetes eleitorais recentes</h3>
          <div className="space-y-3">
            {data.headlines.map((headline) => (
              <a
                key={headline.url}
                href={headline.url}
                target="_blank"
                rel="noreferrer"
                className="flex gap-4 p-3 bg-neutral-50 rounded-lg hover:bg-neutral-100"
              >
                <span className="text-xs text-neutral-400 shrink-0 w-28">{headline.time}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{headline.title}</p>
                  <div className="text-xs text-neutral-500 mt-1">{headline.source} • {headline.mentions.join(", ")}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default async function EleicoesPage() {
  const data = await getElectionsOverview();
  return <ElectionsContent data={data} />;
}
