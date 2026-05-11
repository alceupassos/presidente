"use client";

import { useState } from "react";

const MOCK_TODAY = [
  { time: "08:00", organ: "Câmara", title: "Reunião de líderes", type: "meeting" },
  { time: "09:00", organ: "Senado", title: "Sabatina de indicados ao STM", type: "hearing" },
  { time: "10:00", organ: "STJ", title: "Julgamento de recursos da Lava Jato", type: "judgment" },
  { time: "11:00", organ: "Planalto", title: "Cerimônia de lançamento do programa", type: "event" },
  { time: "14:00", organ: "STF", title: "Ação direta de inconstitucionalidade", type: "judgment" },
  { time: "15:00", organ: "Câmara", title: "Sessão plenária - votações", type: "session" },
  { time: "16:00", organ: "Senado", title: "CPI das Bets - depoimento", type: "cpi" },
  { time: "19:00", organ: "Planalto", title: "Entrevista coletiva do porta-voz", type: "press" },
];

const MOCK_WEEK = [
  { date: "Seg 12/05", events: 18, important: ["Votação da reforma tributária", "Sabatina ministerial"] },
  { date: "Ter 13/05", events: 12, important: ["Decisão do STJ sobre caso X"] },
  { date: "Qua 14/05", events: 15, important: ["CPI das Bets", "Reunião do FMI"] },
  { date: "Qui 15/05", events: 22, important: ["Sessão do STF", "Debate no Senado"] },
  { date: "Sex 16/05", events: 8, important: ["Fechamento semanal"] },
];

export default function AgendaPage() {
  const [view, setView] = useState<"day" | "week">("day");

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
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">Agenda</h2>
            <p className="text-neutral-500 text-sm mt-1">Eventos legislativos, judiciais e governamentais</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setView("day")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === "day" ? "bg-primary-600 text-white" : "bg-neutral-200 text-neutral-700"
              }`}
            >
              Hoje
            </button>
            <button
              onClick={() => setView("week")}
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                view === "week" ? "bg-primary-600 text-white" : "bg-neutral-200 text-neutral-700"
              }`}
            >
              Semana
            </button>
          </div>
        </div>

        {view === "day" ? (
          <div className="space-y-3">
            {MOCK_TODAY.map((event, i) => (
              <div key={i} className="card p-4 flex gap-4">
                <div className="text-center w-16 shrink-0">
                  <span className="text-lg font-bold text-primary-600">{event.time}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 text-xs rounded ${
                      event.organ === "STJ" || event.organ === "STF" ? "bg-purple-100 text-purple-700" :
                      event.organ === "Câmara" || event.organ === "Senado" ? "bg-blue-100 text-blue-700" :
                      "bg-green-100 text-green-700"
                    }`}>
                      {event.organ}
                    </span>
                    <span className="text-xs text-neutral-400 capitalize">{event.type}</span>
                  </div>
                  <p className="font-medium">{event.title}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {MOCK_WEEK.map((day, i) => (
              <div key={i} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{day.date}</span>
                  <span className="text-sm text-neutral-500">{day.events} eventos</span>
                </div>
                <div className="space-y-1">
                  {day.important.map((item, j) => (
                    <p key={j} className="text-sm text-neutral-600">• {item}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}