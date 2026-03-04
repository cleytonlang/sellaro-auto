import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import VehicleCard from "@/components/VehicleCard";
import Footer from "@/components/Footer";
import SidebarAd from "@/components/SidebarAd";
import SellaroWidget from "@/components/SellaroWidget";
import {
  popularSearches,
  maisBuscados,
  nitroAds,
  electricVehicles,
  bmwImages,
  categories,
} from "@/data/vehicles";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <SellaroWidget />
      <Header />
      <main>
        <Hero />

        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex gap-8">
            {/* Sidebar esquerdo - ads */}
            <aside className="hidden w-52 shrink-0 lg:block">
              <div className="sticky top-24">
                <SidebarAd
                  title="PPT ou PDF"
                  description="Gere guias fáceis de seguir em segundos com nossa solução intuitiva."
                  variant="pink"
                />
                <SidebarAd
                  title="Export video, PPT ou PDF"
                  description="Exporte seu conteúdo em múltiplos formatos rapidamente."
                  variant="red"
                />
              </div>
            </aside>

            <div className="min-w-0 flex-1">
              {/* OS MAIS BUSCADOS */}
              <section className="mb-12">
                <SectionHeading title="OS MAIS BUSCADOS" />
                <div className="mb-4 flex flex-wrap gap-2">
                  {popularSearches.map((item) => (
                    <button
                      key={item}
                      className="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {maisBuscados.map((vehicle, i) => (
                    <VehicleCard key={i} {...vehicle} />
                  ))}
                </div>
              </section>

              {/* ANÚNCIOS NITRO HOME */}
              <section className="mb-12">
                <SectionHeading
                  title="ANÚNCIOS NITRO HOME"
                  accentColor="red"
                />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {nitroAds.map((vehicle, i) => (
                    <VehicleCard key={i} {...vehicle} />
                  ))}
                </div>
              </section>

              {/* VEÍCULOS ELÉTRICOS */}
              <section className="mb-12">
                <SectionHeading
                  title="VEÍCULOS ELÉTRICOS"
                  accentColor="green"
                />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {electricVehicles.map((vehicle, i) => (
                    <VehicleCard key={i} {...vehicle} />
                  ))}
                </div>
              </section>

              {/* Maranata BMW - carrossel */}
              <section className="mb-12">
                <h2 className="mb-4 text-lg font-bold uppercase tracking-wide text-gray-900">
                  Maranata BMW
                </h2>
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {bmwImages.map((src, i) => (
                    <div
                      key={i}
                      className="relative h-48 min-w-[280px] shrink-0 overflow-hidden rounded-lg bg-gray-100"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={src}
                        alt={`BMW ${i + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-0.5 text-xs font-medium text-gray-700">
                        in store
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* PRECISA DE UMA AJUDINHA */}
              <section className="mb-12">
                <h2 className="mb-6 text-center text-xl font-bold text-gray-900">
                  PRECISA DE UMA AJUDINHA PARA ESCOLHER O SEU PRÓXIMO VEÍCULO?
                </h2>
                <div className="mb-6 flex justify-center">
                  <button className="rounded-lg bg-orange-500 px-8 py-3 font-medium text-white hover:bg-orange-600">
                    CATEGORIA
                  </button>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      className="flex flex-col items-center gap-2 rounded-full border border-gray-200 bg-white p-4 transition hover:border-orange-500 hover:bg-orange-50"
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="text-xs font-medium text-gray-700">
                        {cat.label}
                      </span>
                    </button>
                  ))}
                </div>
              </section>

              {/* AI Website Builder block */}
              <section className="mb-12">
                <div className="flex items-center justify-between rounded-lg bg-gray-800 p-6 text-white">
                  <div>
                    <h3 className="text-lg font-bold">AI Website Builder</h3>
                    <p className="mt-1 text-sm text-gray-300">
                      Descreva sua ideia e deixe a IA construir um site real, com
                      código, design e lógica incluídos.
                    </p>
                  </div>
                  <button className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600">
                    →
                  </button>
                </div>
              </section>
            </div>

            {/* Sidebar direito - ads */}
            <aside className="hidden w-52 shrink-0 lg:block">
              <div className="sticky top-24">
                <SidebarAd
                  title="Export video, PPT ou PDF"
                  description="Exporte vídeo, apresentações ou documentos em segundos."
                  variant="red"
                />
                <SidebarAd
                  title="PPT ou PDF"
                  description="Soluções intuitivas para criar conteúdo profissional."
                  variant="pink"
                />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
