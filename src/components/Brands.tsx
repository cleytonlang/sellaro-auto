"use client";

import { brands } from "@/data/vehicles";

export default function Brands() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 text-2xl font-bold text-zinc-900">
          Conheça nossas marcas
        </h2>
        <div className="flex flex-wrap justify-center gap-8">
          {brands.map((brand) => (
            <button
              key={brand.name}
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-zinc-200 transition hover:border-emerald-500 hover:shadow-md"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
