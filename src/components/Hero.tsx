"use client";

export default function Hero() {
  return (
    <section className="relative min-h-[420px] bg-zinc-700">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1920&h=600&fit=crop"
          alt="Carro"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-zinc-900/60" />
      </div>

      <div className="relative mx-auto flex max-w-5xl flex-col items-center justify-center px-4 py-16 text-center">
        <h1 className="mb-8 text-3xl font-bold text-white drop-shadow-lg md:text-4xl">
          Pesquise carros perto de você — Compre hoje!
        </h1>

        <div className="flex w-full max-w-4xl flex-col gap-3 rounded-lg bg-white/95 p-4 shadow-xl backdrop-blur sm:flex-row">
          <select className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option value="">Marca</option>
            <option>Volkswagen</option>
            <option>Fiat</option>
            <option>Ford</option>
            <option>Toyota</option>
            <option>Honda</option>
          </select>
          <select className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option value="">Modelo</option>
            <option>Gol</option>
            <option>Onix</option>
            <option>Corolla</option>
            <option>Civic</option>
          </select>
          <select className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option value="">Ano</option>
            <option>2024</option>
            <option>2023</option>
            <option>2022</option>
            <option>2021</option>
            <option>2020</option>
          </select>
          <select className="rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500">
            <option value="">Faixa de preço</option>
            <option>Até R$ 50.000</option>
            <option>R$ 50.000 - R$ 80.000</option>
            <option>R$ 80.000 - R$ 120.000</option>
            <option>Acima de R$ 120.000</option>
          </select>
          <button className="rounded-lg bg-emerald-500 px-6 py-3 font-medium text-white transition hover:bg-emerald-600">
            Pesquisar
          </button>
        </div>
      </div>
    </section>
  );
}
