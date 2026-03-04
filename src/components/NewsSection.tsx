"use client";

import { newsArticles } from "@/data/vehicles";

export default function NewsSection() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-8 text-2xl font-bold text-zinc-900">
          Notícias e reviews
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {newsArticles.map((article, i) => (
            <article
              key={i}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="aspect-video bg-zinc-100">
                <img
                  src={article.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-zinc-900">{article.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{article.excerpt}</p>
                <a
                  href="#"
                  className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700"
                >
                  Leia mais →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
