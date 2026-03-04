"use client";

import type { Vehicle } from "@/data/vehicles";
import { badgeConfig } from "@/data/vehicles";

interface VehicleCardProps extends Vehicle {
  dark?: boolean;
}

export default function VehicleCard({
  image,
  make,
  model,
  year,
  price,
  mileage,
  transmission,
  fuel,
  location,
  badge,
  dark = false,
}: VehicleCardProps) {
  const badgeInfo = badge ? badgeConfig[badge] : null;

  return (
    <div
      className={`group overflow-hidden rounded-lg border shadow-sm transition hover:shadow-md ${
        dark
          ? "border-zinc-600 bg-zinc-800"
          : "border-zinc-200 bg-white"
      }`}
    >
      <div className="relative aspect-[4/3] bg-zinc-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${make} ${model}`}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        {badgeInfo && (
          <span
            className={`absolute left-2 top-2 rounded px-2 py-0.5 text-xs font-medium ${badgeInfo.className}`}
          >
            {badgeInfo.label}
          </span>
        )}
        <div className="absolute right-2 top-2">
          <button
            className="rounded-full bg-white/90 p-1.5 text-zinc-600 hover:bg-white"
            aria-label="Favoritar"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`p-4 ${dark ? "text-zinc-100" : "text-zinc-900"}`}>
        <h3 className="font-semibold">
          {make} {model} {year}
        </h3>
        <p className="mt-1 text-lg font-bold text-emerald-500">{price}</p>
        <p className="mt-1 text-sm text-zinc-500">{location}</p>
        <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-500">
          <span>{transmission}</span>
          {fuel && (
            <>
              <span>•</span>
              <span>{fuel}</span>
            </>
          )}
          <span>•</span>
          <span>{mileage}</span>
        </div>
        <button className="mt-3 w-full rounded-lg bg-emerald-500 py-2 text-sm font-medium text-white transition hover:bg-emerald-600">
          Ver detalhes
        </button>
      </div>
    </div>
  );
}
