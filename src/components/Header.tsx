"use client";

import Link from "next/link";

const navLinks = [
  { label: "HOME", href: "#" },
  { label: "COMPRAR/TROCAR", href: "#" },
  { label: "VENDER ANUNCIO", href: "#" },
  { label: "REVENDER", href: "#" },
  { label: "AJUDA", href: "#" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-bold tracking-tight text-gray-900">
          SEMINOVOS
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-gray-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link
            href="#"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Conta
          </Link>
          <Link
            href="#"
            className="rounded bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600"
          >
            Anuncie
          </Link>
        </div>
      </div>
    </header>
  );
}
