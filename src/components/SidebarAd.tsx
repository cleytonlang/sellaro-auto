"use client";

interface SidebarAdProps {
  title: string;
  description: string;
  variant?: "pink" | "red";
}

export default function SidebarAd({
  title,
  description,
  variant = "pink",
}: SidebarAdProps) {
  const bgClass =
    variant === "red"
      ? "bg-red-50 border-red-100"
      : "bg-pink-50 border-pink-100";

  return (
    <div
      className={`mb-4 rounded-lg border p-4 transition hover:shadow-md ${bgClass}`}
    >
      <h3
        className={`mb-2 font-bold ${variant === "red" ? "text-red-600" : "text-pink-600"}`}
      >
        {title}
      </h3>
      <p className="mb-3 text-sm text-gray-600">{description}</p>
      <button
        className={`flex items-center gap-1 text-sm font-medium ${variant === "red" ? "text-red-600" : "text-pink-600"}`}
      >
        Saiba mais
        <span>→</span>
      </button>
    </div>
  );
}
