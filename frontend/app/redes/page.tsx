"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

import { getSocialOverview } from "../../lib/social-overview";

function RedesContent({ data }: { data: Awaited<ReturnType<typeof getSocialOverview>> }) {
  const [activeTab, setActiveTab] = useState<"trending" | "accounts" | "viral">("trending");

  const growthOption = {
    tooltip: { trigger: "axis" },
    legend: { data: data.accounts.map((account) => account.name) },
    xAxis: { type: "category", data: ["D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Hoje"] },
    yAxis: { type: "value", name: "Menções" },
    series: data.accounts.slice(0, 4).map((account, index) => ({
      name: account.name,
      type: "line",
      smooth: true,
      data: [0, 0, 0, Math.max(0, account.mentions - 1), account.mentions, account.mentions, account.mentions],
    })),
    grid: { left: 50, right: 20, bottom: 30 },
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Redes Sociais</h2>
          <p className="text-neutral-500 text-sm mt-1">Radar de conversa pública derivado das fontes monitoradas</p>
        </div>

        <div className="flex gap-2 mb-6">
          {(["trending", "accounts", "viral"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
              }`}
            >
              {tab === "trending" ? "Em Alta" : tab === "accounts" ? "Contas" : "Virais"}
            </button>
          ))}
        </div>

        {activeTab === "trending" && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Tópicos em Alta</h3>
              <div className="space-y-3">
                {data.topics.map((topic, index) => (
                  <div key={topic.topic} className="flex items-center gap-4 p-3 bg-neutral-50 rounded-lg">
                    <span className="text-lg font-bold text-neutral-300 w-6">#{index + 1}</span>
                    <div className="flex-1">
                      <p className="font-medium">{topic.topic}</p>
                      <p className="text-xs text-neutral-500">{topic.volume.toLocaleString()} sinais agregados</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Evolução de presença</h3>
              <ReactECharts option={growthOption} style={{ height: 250 }} />
            </div>
          </div>
        )}

        {activeTab === "accounts" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Contas monitoradas</h3>
            <div className="space-y-3">
              {data.accounts.map((account) => (
                <div key={account.handle} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg">
                    {account.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{account.name}</p>
                    <p className="text-sm text-neutral-500">{account.handle} • {account.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{account.mentions}</p>
                    <p className="text-xs text-neutral-500">menções</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{account.trendLabel}</p>
                    <p className="text-xs text-neutral-500">cobertura</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "viral" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Histórias em alta</h3>
            <div className="space-y-4">
              {data.viralStories.map((story) => (
                <a key={story.url} href={story.url} target="_blank" rel="noreferrer" className="block p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">{story.source}</span>
                    <span className="text-xs text-neutral-400">{story.time}</span>
                  </div>
                  <p className="text-sm">{story.title}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default async function RedesPage() {
  const data = await getSocialOverview();
  return <RedesContent data={data} />;
}
