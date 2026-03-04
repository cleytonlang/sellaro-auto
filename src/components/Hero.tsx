"use client";

import { useState } from "react";

const vehicleTypes = [
  { id: "car", label: "Carro", icon: "🚗" },
  { id: "motorcycle", label: "Moto", icon: "🏍️" },
  { id: "truck", label: "Caminhão", icon: "🚚" },
];

export default function Hero() {
  const [selectedType, setSelectedType] = useState("car");
  const [search, setSearch] = useState("");

  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h1 className="mb-8 text-2xl font-bold text-gray-900 md:text-3xl">
          QUAL VEÍCULO VOCÊ PROCURA?
        </h1>
        <div className="mb-6 flex justify-center gap-8">
          {vehicleTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className={`flex flex-col items-center gap-2 rounded-full p-4 transition ${
                selectedType === type.id
                  ? "bg-orange-100 ring-2 ring-orange-500"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <span className="text-2xl">{type.icon}</span>
              <span className="text-xs font-medium text-gray-700">
                {type.label}
              </span>
            </button>
          ))}
        </div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Qual a fabricante ou modelo?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-gray-700 placeholder-gray-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
          <button className="rounded-lg bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600">
            PESQUISAR TODOS VEÍCULOS
          </button>
        </div>
        <div className="overflow-hidden rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 p-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="h-16 w-24 rounded bg-gray-200" />
            <div className="h-16 w-24 rounded bg-gray-200" />
            <p className="font-medium text-gray-700">PROBLEMA veículo</p>
            <div className="h-10 w-10 rounded-full bg-red-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
