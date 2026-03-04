"use client";

export default function AppCTA() {
  return (
    <section className="bg-zinc-900 py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 lg:flex-row lg:justify-between">
        <div className="max-w-xl text-center lg:text-left">
          <h2 className="text-3xl font-bold text-white">
            Encontre o carro seminovo ideal a qualquer hora, em qualquer lugar!
          </h2>
          <p className="mt-4 text-zinc-400">
            Baixe o app e pesquise, compare e negocie direto pelo celular.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4 lg:justify-start">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-3 text-white hover:bg-zinc-700"
            >
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              App Store
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-3 text-white hover:bg-zinc-700"
            >
              <svg className="h-8 w-8" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-5.384 5.384 3.082 3.082L21 12.001 14.801 5.801l-3.082 3.082 2.781 2.824zM5.436 3.654L10.59 8.81 5.436 13.964V3.654z"
                />
              </svg>
              Google Play
            </a>
          </div>
        </div>
        <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-2xl bg-zinc-800 lg:h-80 lg:w-80">
          <img
            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=500&fit=crop"
            alt="App no celular"
            className="h-full w-full object-cover opacity-90"
          />
        </div>
      </div>
    </section>
  );
}
