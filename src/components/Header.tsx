"use client";

import Link from "next/link";

const navLinks = [
  { label: "Carros Novos", href: "#" },
  { label: "Seminovos", href: "#" },
  { label: "Venda seu Carro", href: "#" },
  { label: "Revendas", href: "#" },
  { label: "Notícias e Reviews", href: "#" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-zinc-800">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-emerald-400"
        >
          Sellaro Auto Car
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="rounded px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
            aria-label="Carrinho"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </Link>
          <Link
            href="#"
            className="rounded bg-zinc-700 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-600"
          >
            Entrar
          </Link>
          <Link
            href="#"
            className="rounded bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
          >
            Cadastrar
          </Link>
        </div>
      </div>
    </header>
  );
}
