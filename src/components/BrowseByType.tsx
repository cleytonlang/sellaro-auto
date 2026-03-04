"use client";

import { browseTypes } from "@/data/vehicles";

export default function BrowseByType() {
  return (
    <section className="relative bg-zinc-900 py-16">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&h=500&fit=crop"
          alt=""
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-zinc-900/80" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4">
        <h2 className="mb-8 text-2xl font-bold text-white">
          Navegar por tipo
        </h2>
        <div className="flex items-center gap-4">
          <button
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            aria-label="Anterior"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex flex-1 gap-6 overflow-x-auto pb-2">
            {browseTypes.map((type) => (
              <button
                key={type.id}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-white transition hover:bg-white/10"
              >
                <span className="text-2xl">{type.icon}</span>
                <span className="text-sm font-medium">{type.label}</span>
              </button>
            ))}
          </div>
          <button
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30"
            aria-label="Próximo"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
