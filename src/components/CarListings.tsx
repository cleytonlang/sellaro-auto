"use client";

import { useState } from "react";
import VehicleCard from "./VehicleCard";
import { carListings } from "@/data/vehicles";

export default function CarListings() {
  const [activeTab, setActiveTab] = useState<"new" | "used">("new");

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex border-b border-zinc-200">
            <button
              onClick={() => setActiveTab("new")}
              className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
                activeTab === "new"
                  ? "border-emerald-500 text-emerald-600"
                  : "border-transparent text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Carros novos
            </button>
            <button
              onClick={() => setActiveTab("used")}
              className={`border-b-2 px-4 py-2 text-sm font-medium transition ${
                activeTab === "used"
                  ? "border-emerald-500 text-emerald-600"
                  : "border-transparent text-zinc-600 hover:text-zinc-900"
              }`}
            >
              Seminovos
            </button>
          </div>
          <select className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option>Ordenar por: Relevância</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais recentes</option>
          </select>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {carListings.map((vehicle, i) => (
            <VehicleCard key={i} {...vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
