"use client";

import VehicleCard from "./VehicleCard";
import { trendingVehicles } from "@/data/vehicles";

export default function TrendingSection() {
  return (
    <section className="bg-zinc-900 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-white">
            Pesquisas em alta perto de você
          </h2>
          <select className="rounded-lg border border-zinc-600 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option>Ver todos</option>
          </select>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingVehicles.map((vehicle, i) => (
            <VehicleCard key={i} {...vehicle} dark />
          ))}
        </div>
      </div>
    </section>
  );
}
