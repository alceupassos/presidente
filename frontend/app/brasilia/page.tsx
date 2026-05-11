"use client";

import { useState } from "react";
import ReactECharts from "echarts-for-react";

const MOCK_INSTITUTIONS = {
  stj: {
    name: "STJ",
    fullName: "Superior Tribunal de Justiça",
    todayEvents: 8,
    pending: 23,
    recentDecisions: [
      { time: "14:32", title: "HC a réu da Lava Jato é negado pela 5ª Turma", impact: "high" },
      { time: "12:15", title: "STF reconhece repercussão geral em caso tributário", impact: "medium" },
      { time: "10:45", title: "Ministro nega liberdade a investigados na Operation", impact: "high" },
      { time: "09:20", title: "STJ julga recurso contra condenação de ex-governador", impact: "medium" },
    ],
    topMinisters: [
      { name: "Ministro A", cases: 45, theme: "Criminal" },
      { name: "Ministro B", cases: 38, theme: "Tributário" },
      { name: "Ministro C", cases: 32, theme: "Civil" },
    ],
  },
  camara: {
    name: "Câmara",
    fullName: "Câmara dos Deputados",
    todayVotings: 12,
    inProgress: 3,
    recentVotings: [
      { time: "14:45", title: "PLP 12/2026 - Reforma Tributária", result: "approved", votes: "326-89" },
      { time: "13:30", title: "PL 2345/2026 - Lei de Diretrizes Orçamentárias", result: "approved", votes: "352-67" },
      { time: "11:20", title: "MPV 1200/2026 - Programa Social", result: "pending" },
      { time: "10:00", title: "PL 1890/2026 - Segurança Pública", result: "rejected", votes: "156-201" },
    ],
    partyDiscipline: [
      { party: "PT", discipline: 92 },
      { party: "PL", discipline: 94 },
      { party: "MDB", discipline: 78 },
      { party: "PSB", discipline: 85 },
      { party: "UNIÃO", discipline: 88 },
    ],
  },
  senado: {
    name: "Senado",
    fullName: "Senado Federal",
    todaySessions: 5,
    inProgress: true,
    recentEvents: [
      { time: "15:00", title: "Sabatina de indicados para STM", status: "in_progress" },
      { time: "14:00", title: "CPI das Bets - depoimento de ministro", status: "scheduled" },
      { time: "11:30", title: "Aprovação de créditos para educação", status: "completed" },
      { time: "10:00", title: "Debate sobre腐 reforma tributária", status: "completed" },
    ],
  },
  planalto: {
    name: "Planalto",
    fullName: "Palácio do Planalto",
    todayNews: 15,
    recentAnnouncements: [
      { time: "14:50", title: "Governo anuncia novo programa demoradia", category: "Social" },
      { time: "13:15", title: "Ministro da Fazenda fala sobre déficit fiscal", category: "Economia" },
      { time: "11:30", title: "Cerimônia de lançamento do programa", category: "Eventos" },
      { time: "10:00", title: "Reunião com governadores sobre segurança", category: "Política" },
    ],
    approvalRating: 58,
    pressureIndex: 42,
  },
};

export default function BrasiliaPage() {
  const [activeTab, setActiveTab] = useState<"all" | "stj" | "camara" | "senado" | "planalto">("all");

  const disciplineOption = {
    tooltip: { trigger: "axis" },
    xAxis: { type: "value", name: "%", max: 100 },
    yAxis: { type: "category", data: MOCK_INSTITUTIONS.camara.partyDiscipline.map((p) => p.party) },
    series: [
      {
        type: "bar",
        data: MOCK_INSTITUTIONS.camara.partyDiscipline.map((p) => ({
          value: p.discipline,
          itemStyle: { color: p.discipline >= 90 ? "#22c55e" : p.discipline >= 80 ? "#3b82f6" : "#f59e0b" },
        })),
        label: { show: true, position: "right", formatter: "{c}%" },
      },
    ],
    grid: { left: 50, right: 60, bottom: 30 },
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
              <a href="/brasilia" className="text-primary-400">Brasília</a>
              <a href="/midia" className="hover:text-primary-400 transition-colors">Mídia</a>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Page Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Brasília Agora</h2>
          <p className="text-neutral-500 text-sm mt-1">Cobertura em tempo real dos quatro poderes</p>
        </div>

        {/* Institution Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {(["all", "stj", "camara", "senado", "planalto"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? "bg-primary-600 text-white"
                  : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
              }`}
            >
              {tab === "all" ? "Todos" : tab === "stj" ? "STJ" : tab === "camara" ? "Câmara" : tab === "senado" ? "Senado" : "Planalto"}
            </button>
          ))}
        </div>

        {/* Institution Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div
            className={`card p-4 cursor-pointer hover:shadow-md transition-shadow ${
              activeTab !== "all" && activeTab !== "stj" ? "opacity-50" : ""
            }`}
            onClick={() => setActiveTab("stj")}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold">{MOCK_INSTITUTIONS.stj.name}</span>
              <span className="text-2xl font-bold text-primary-600">{MOCK_INSTITUTIONS.stj.todayEvents}</span>
            </div>
            <p className="text-xs text-neutral-500">{MOCK_INSTITUTIONS.stj.fullName}</p>
            <div className="mt-2 text-xs text-neutral-400">{MOCK_INSTITUTIONS.stj.pending} casos pendentes</div>
          </div>

          <div
            className={`card p-4 cursor-pointer hover:shadow-md transition-shadow ${
              activeTab !== "all" && activeTab !== "camara" ? "opacity-50" : ""
            }`}
            onClick={() => setActiveTab("camara")}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold">{MOCK_INSTITUTIONS.camara.name}</span>
              <span className="text-2xl font-bold text-primary-600">{MOCK_INSTITUTIONS.camara.todayVotings}</span>
            </div>
            <p className="text-xs text-neutral-500">{MOCK_INSTITUTIONS.camara.fullName}</p>
            <div className="mt-2 text-xs text-neutral-400">{MOCK_INSTITUTIONS.camara.inProgress} votações em andamento</div>
          </div>

          <div
            className={`card p-4 cursor-pointer hover:shadow-md transition-shadow ${
              activeTab !== "all" && activeTab !== "senado" ? "opacity-50" : ""
            }`}
            onClick={() => setActiveTab("senado")}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold">{MOCK_INSTITUTIONS.senado.name}</span>
              <span className="text-2xl font-bold text-primary-600">{MOCK_INSTITUTIONS.senado.todaySessions}</span>
            </div>
            <p className="text-xs text-neutral-500">{MOCK_INSTITUTIONS.senado.fullName}</p>
            <div className="mt-2 text-xs text-neutral-400">
              {MOCK_INSTITUTIONS.senado.inProgress ? "Sessão em andamento" : "Sem sessão"}
            </div>
          </div>

          <div
            className={`card p-4 cursor-pointer hover:shadow-md transition-shadow ${
              activeTab !== "all" && activeTab !== "planalto" ? "opacity-50" : ""
            }`}
            onClick={() => setActiveTab("planalto")}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-semibold">{MOCK_INSTITUTIONS.planalto.name}</span>
              <span className="text-2xl font-bold text-primary-600">{MOCK_INSTITUTIONS.planalto.todayNews}</span>
            </div>
            <p className="text-xs text-neutral-500">{MOCK_INSTITUTIONS.planalto.fullName}</p>
            <div className="mt-2 text-xs text-neutral-400">Aprovação: {MOCK_INSTITUTIONS.planalto.approvalRating}%</div>
          </div>
        </div>

        {/* Detailed Content */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* STJ */}
          {(activeTab === "all" || activeTab === "stj") && (
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">STJ - Decisões Recentes</h3>
              <div className="space-y-3">
                {MOCK_INSTITUTIONS.stj.recentDecisions.map((decision, i) => (
                  <div key={i} className="flex gap-3 p-2 bg-neutral-50 rounded-lg">
                    <span className="text-xs text-neutral-400 shrink-0">{decision.time}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{decision.title}</p>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded ${
                          decision.impact === "high"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {decision.impact === "high" ? "Alto impacto" : "Médio impacto"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Câmara */}
          {(activeTab === "all" || activeTab === "camara") && (
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Câmara - Votações</h3>
              <div className="space-y-3 mb-4">
                {MOCK_INSTITUTIONS.camara.recentVotings.map((voting, i) => (
                  <div key={i} className="flex gap-3 p-2 bg-neutral-50 rounded-lg">
                    <span className="text-xs text-neutral-400 shrink-0">{voting.time}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{voting.title}</p>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded ${
                          voting.result === "approved"
                            ? "bg-green-100 text-green-700"
                            : voting.result === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {voting.result === "approved" ? "Aprovado" : voting.result === "rejected" ? "Rejeitado" : "Pendente"}
                      </span>
                      {voting.votes && <span className="text-xs text-neutral-400 ml-2">{voting.votes}</span>}
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Disciplina Partidária</h4>
                <ReactECharts option={disciplineOption} style={{ height: 150 }} />
              </div>
            </div>
          )}

          {/* Senado */}
          {(activeTab === "all" || activeTab === "senado") && (
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Senado - Agenda</h3>
              <div className="space-y-3">
                {MOCK_INSTITUTIONS.senado.recentEvents.map((event, i) => (
                  <div key={i} className="flex gap-3 p-2 bg-neutral-50 rounded-lg">
                    <span className="text-xs text-neutral-400 shrink-0">{event.time}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{event.title}</p>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded ${
                          event.status === "in_progress"
                            ? "bg-green-100 text-green-700"
                            : event.status === "completed"
                            ? "bg-neutral-200 text-neutral-600"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {event.status === "in_progress" ? "Em andamento" : event.status === "completed" ? "Concluído" : "Agendado"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Planalto */}
          {(activeTab === "all" || activeTab === "planalto") && (
            <div className="card p-4">
              <h3 className="text-lg font-semibold mb-4">Planalto - Notícias</h3>
              <div className="space-y-3 mb-4">
                {MOCK_INSTITUTIONS.planalto.recentAnnouncements.map((news, i) => (
                  <div key={i} className="flex gap-3 p-2 bg-neutral-50 rounded-lg">
                    <span className="text-xs text-neutral-400 shrink-0">{news.time}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{news.title}</p>
                      <span className="text-xs px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">
                        {news.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-neutral-50 rounded-lg text-center">
                  <div className="text-2xl font-bold text-primary-600">{MOCK_INSTITUTIONS.planalto.approvalRating}%</div>
                  <div className="text-xs text-neutral-500">Aprovação</div>
                </div>
                <div className="p-3 bg-neutral-50 rounded-lg text-center">
                  <div className="text-2xl font-bold text-yellow-600">{MOCK_INSTITUTIONS.planalto.pressureIndex}%</div>
                  <div className="text-xs text-neutral-500">Pressão</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}