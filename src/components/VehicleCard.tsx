"use client";

interface VehicleCardProps {
  image: string;
  make: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  transmission: string;
  location: string;
}

export default function VehicleCard({
  image,
  make,
  model,
  year,
  price,
  mileage,
  transmission,
  location,
}: VehicleCardProps) {
  return (
    <div className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative aspect-[4/3] bg-gray-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={`${make} ${model}`}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
        <div className="absolute right-2 top-2 flex gap-1">
          <button className="rounded-full bg-white/90 p-1.5 text-gray-600 hover:bg-white">
            ♥
          </button>
          <button className="rounded-full bg-white/90 p-1.5 text-gray-600 hover:bg-white">
            ↗
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900">
          {make} {model} - {year}
        </h3>
        <p className="mt-1 text-lg font-bold text-orange-500">{price}</p>
        <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500">
          <span>{mileage}</span>
          <span>•</span>
          <span>{transmission}</span>
          <span>•</span>
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}
