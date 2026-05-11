"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

const MOCK_TRENDING = [
  { topic: "Reforma Tributária", volume: 45200, trend: "+12%", sentiment: 0.2 },
  { topic: "CPI das Bets", volume: 38100, trend: "+8%", sentiment: -0.3 },
  { topic: "Eleições 2026", volume: 29500, trend: "+5%", sentiment: 0.1 },
  { topic: "STF", volume: 22100, trend: "-2%", sentiment: -0.1 },
  { topic: "G20", volume: 18900, trend: "+15%", sentiment: 0.4 },
];

const MOCK_TOP_ACCOUNTS = [
  { name: "Lula", handle: "@LulaOficial", platform: "X", followers: "12.8M", engagement: 4.2, postsToday: 23 },
  { name: "Bolsonaro", handle: "@jairbolsonaro", platform: "X", followers: "21.5M", engagement: 5.1, postsToday: 18 },
  { name: "Ciro Gomes", handle: "@cirogomes", platform: "X", followers: "3.2M", engagement: 3.8, postsToday: 12 },
  { name: "Marina Silva", handle: "@MarinaSilva", platform: "X", followers: "2.1M", engagement: 4.5, postsToday: 8 },
];

const MOCK_GROWTH_DATA = {
  dates: ["01/05", "02/05", "03/05", "04/05", "05/05", "06/05", "07/05"],
  lula: [12.5, 12.7, 12.6, 12.8, 12.9, 13.0, 13.1],
  bolsonaro: [21.3, 21.4, 21.2, 21.5, 21.4, 21.6, 21.7],
  marina: [1.9, 2.0, 1.8, 2.1, 2.0, 2.2, 2.1],
};

const MOCK_VIRAL_POSTS = [
  { time: "14:32", author: "Lula", content: "Nosso compromisso com a educação pública segue forte. Hoje anunciamos novos investimentos...", likes: 45200, shares: 12300 },
  { time: "13:15", author: "Bolsonaro", content: "O povo brasileiro merece um governo que respeita suas tradições e valores.", likes: 38100, shares: 9800 },
  { time: "11:45", author: "Ciro Gomes", content: "A reforma tributária é urgente. Sem mudanças estruturais, o país não cresce.", likes: 15200, shares: 4200 },
];

export default function RedesPage() {
  const [activeTab, setActiveTab] = useState<"trending" | "accounts" | "viral">("trending");

  const growthOption = {
    tooltip: { trigger: "axis" },
    legend: { data: ["Lula", "Bolsonaro", "Marina"] },
    xAxis: { type: "category", data: MOCK_GROWTH_DATA.dates },
    yAxis: { type: "value", name: "Seguidores (M)" },
    series: [
      { name: "Lula", type: "line", data: MOCK_GROWTH_DATA.lula, smooth: true, itemStyle: { color: "#e11d48" } },
      { name: "Bolsonaro", type: "line", data: MOCK_GROWTH_DATA.bolsonaro, smooth: true, itemStyle: { color: "#15803d" } },
      { name: "Marina", type: "line", data: MOCK_GROWTH_DATA.marina, smooth: true, itemStyle: { color: "#0369a1" } },
    ],
    grid: { left: 50, right: 20, bottom: 30 },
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
              <a href="/eleicoes" className="hover:text-primary-400 transition-colors">Eleições</a>
              <a href="/brasilia" className="hover:text-primary-400 transition-colors">Brasília</a>
              <a href="/midia" className="hover:text-primary-400 transition-colors">Mídia</a>
              <a href="/redes" className="text-primary-400">Redes</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Redes Sociais</h2>
          <p className="text-neutral-500 text-sm mt-1">Monitoramento de X, YouTube, Instagram</p>
        </div>

        {/* Tabs */}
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
                {MOCK_TRENDING.map((topic, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-neutral-50 rounded-lg">
                    <span className="text-lg font-bold text-neutral-300 w-6">#{i + 1}</span>
                    <div className="flex-1">
                      <p className="font-medium">{topic.topic}</p>
                      <p className="text-xs text-neutral-500">{topic.volume.toLocaleString()} menções</p>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-medium ${topic.trend.startsWith("+") ? "text-green-600" : "text-red-600"}`}>
                        {topic.trend}
                      </span>
                      <div className={`w-2 h-2 rounded-full mt-1 ml-auto ${
                        topic.sentiment > 0.2 ? "bg-green-500" : topic.sentiment < -0.2 ? "bg-red-500" : "bg-neutral-400"
                      }`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Crescimento de Seguidores</h3>
              <ReactECharts option={growthOption} style={{ height: 250 }} />
            </div>
          </div>
        )}

        {activeTab === "accounts" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Contas Monitoradas</h3>
            <div className="space-y-3">
              {MOCK_TOP_ACCOUNTS.map((account, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-neutral-50 rounded-lg">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-lg">
                    {account.name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{account.name}</p>
                    <p className="text-sm text-neutral-500">{account.handle} • {account.platform}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{account.followers}</p>
                    <p className="text-xs text-neutral-500">seguidores</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{account.engagement}%</p>
                    <p className="text-xs text-neutral-500">engajamento</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{account.postsToday}</p>
                    <p className="text-xs text-neutral-500">posts hoje</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "viral" && (
          <div className="card p-4">
            <h3 className="text-lg font-semibold mb-4">Posts mais Virais</h3>
            <div className="space-y-4">
              {MOCK_VIRAL_POSTS.map((post, i) => (
                <div key={i} className="p-4 bg-neutral-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-medium">{post.author}</span>
                    <span className="text-xs text-neutral-400">{post.time}</span>
                  </div>
                  <p className="text-sm mb-3">{post.content}</p>
                  <div className="flex gap-4 text-sm text-neutral-500">
                    <span>❤️ {post.likes.toLocaleString()}</span>
                    <span>🔄 {post.shares.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}