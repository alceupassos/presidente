"use client";

import { useEffect, useState } from "react";

type TickerItem = {
  source: string;
  title: string;
  url: string;
};

export default function TickerClient({ items }: { items: TickerItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [isPaused, items.length]);

  if (!items.length) return null;

  const current = items[activeIndex];

  return (
    <div className="bg-neutral-950 text-neutral-100 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-start gap-4">
        <div className="shrink-0 pt-1">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">Agora</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-xs font-medium text-neutral-400">{current.source}</span>
            <span className="text-xs text-neutral-600">
              {activeIndex + 1}/{items.length}
            </span>
          </div>
          <a
            href={current.url}
            target="_blank"
            rel="noreferrer"
            className="block text-sm md:text-[15px] leading-6 text-neutral-100 hover:text-amber-300 transition-colors"
          >
            {current.title}
          </a>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveIndex((currentIndex) => (currentIndex - 1 + items.length) % items.length)}
            className="ticker-control"
            aria-label="Anterior"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((currentValue) => !currentValue)}
            className="ticker-control"
            aria-label={isPaused ? "Continuar" : "Pausar"}
          >
            {isPaused ? "▶" : "❚❚"}
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((currentIndex) => (currentIndex + 1) % items.length)}
            className="ticker-control"
            aria-label="Próximo"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
