import { getInstitutionsOverview } from "../../lib/institutions-overview";

export default async function BrasiliaPage() {
  const data = await getInstitutionsOverview();

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">Brasília Agora</h2>
          <p className="text-neutral-500 text-sm mt-1">Cobertura institucional ao vivo de Câmara, Senado e STJ</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {data.cards.map((card) => (
            <div key={card.source} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-semibold">{card.source}</span>
                <span className="text-2xl font-bold text-primary-600">{card.count}</span>
              </div>
              <p className="text-xs text-neutral-500">{card.lastUpdate}</p>
              <div className="mt-3 text-sm text-neutral-700">{card.latestTitle ?? "Sem atualização recente"}</div>
            </div>
          ))}
        </div>

        <div className="card p-4">
          <h3 className="text-lg font-semibold mb-4">Eventos e decisões recentes</h3>
          <div className="space-y-3">
            {data.events.map((event) => (
              <a
                key={`${event.source}-${event.url}`}
                href={event.url}
                target="_blank"
                rel="noreferrer"
                className="flex gap-4 p-3 bg-neutral-50 rounded-lg hover:bg-neutral-100"
              >
                <span className="text-xs text-neutral-400 shrink-0 w-28">{event.time}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium">{event.title}</p>
                  <span className="text-xs text-neutral-500">{event.source}</span>
                </div>
                <div className={`w-3 h-3 rounded-full shrink-0 ${
                  event.sentiment > 0.2 ? "bg-green-500" : event.sentiment < -0.2 ? "bg-red-500" : "bg-neutral-400"
                }`} />
              </a>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
