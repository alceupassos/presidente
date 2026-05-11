"use client";

const TICKER_ITEMS = [
  "STJ julga recurso de réu da Lava Jato",
  "Câmara aprova projeto de lei sobre economia",
  "Senado inicia sabatina de ministro",
  "Pesquisa Datafolha: Lula 48%, Bolsonaro 22%",
  "Planalto anuncia novo programa social",
  "STF suspende votação sobre Orçamento",
  "CPI das Bets convoca ministro da Fazenda",
];

export default function Ticker() {
  return (
    <div className="bg-primary-700 py-1.5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 flex items-center gap-8">
        <span className="text-xs font-semibold uppercase shrink-0">Agora</span>
        <div className="ticker flex-1 overflow-hidden">
          <div className="ticker-content text-sm whitespace-nowrap" style={{ animation: `ticker 30s linear infinite` }}>
            {TICKER_ITEMS.join(" • ")}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}