"use client";

import { useState } from "react";

export default function FinancingCalculator() {
  const [price, setPrice] = useState(100000);
  const [down, setDown] = useState(20000);
  const [term, setTerm] = useState(48);
  const [rate, setRate] = useState(1.99);

  const principal = price - down;
  const monthlyRate = rate / 100 / 12;
  const monthly =
    monthlyRate === 0
      ? principal / term
      : (principal * monthlyRate * Math.pow(1 + monthlyRate, term)) /
        (Math.pow(1 + monthlyRate, term) - 1);
  const totalPayment = monthly * term;
  const totalInterest = totalPayment - principal;

  return (
    <section className="bg-zinc-100 py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 lg:flex-row lg:items-center">
        <div className="flex-1 rounded-xl bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-bold text-zinc-900">
            Calculadora de financiamento
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Preço do carro (R$)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Entrada (R$)
              </label>
              <input
                type="number"
                value={down}
                onChange={(e) => setDown(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Prazo (meses)
              </label>
              <select
                value={term}
                onChange={(e) => setTerm(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              >
                <option value={24}>24</option>
                <option value={36}>36</option>
                <option value={48}>48</option>
                <option value={60}>60</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Taxa de juros (% a.m.)
              </label>
              <input
                type="number"
                step={0.01}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full rounded-lg border border-zinc-200 px-4 py-2 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
            <div className="mt-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <p className="text-sm text-zinc-600">Parcela mensal</p>
              <p className="text-xl font-bold text-emerald-600">
                R$ {monthly.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
              <p className="mt-2 text-sm text-zinc-600">Total de juros</p>
              <p className="font-semibold text-zinc-900">
                R$ {totalInterest.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
              <p className="mt-1 text-sm text-zinc-600">Total a pagar</p>
              <p className="font-semibold text-zinc-900">
                R$ {totalPayment.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-zinc-200">
            <img
              src="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop"
              alt="Carro"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
