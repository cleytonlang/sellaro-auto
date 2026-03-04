"use client";

interface SectionHeadingProps {
  title: string;
  accentColor?: "default" | "green" | "red";
  viewMoreHref?: string;
}

export default function SectionHeading({
  title,
  accentColor = "default",
  viewMoreHref = "#",
}: SectionHeadingProps) {
  const colorClass =
    accentColor === "green"
      ? "text-green-600"
      : accentColor === "red"
        ? "text-red-600"
        : "text-gray-900";

  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className={`text-lg font-bold uppercase tracking-wide ${colorClass}`}>
        {title}
      </h2>
      <a
        href={viewMoreHref}
        className="text-sm font-medium text-orange-500 hover:text-orange-600"
      >
        VER MAIS
      </a>
    </div>
  );
}
