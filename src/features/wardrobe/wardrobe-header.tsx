import type { ReactNode } from "react";

export function WardrobeHeader({
  title = "Wardrobe",
  start,
  end,
}: {
  title?: string;
  start?: ReactNode;
  end?: ReactNode;
}) {
  return (
    <header className="flex min-h-11 items-center gap-2">
      {start}
      {/* Announces the count while garments are being selected. */}
      <h1
        aria-live="polite"
        className="mr-auto text-[1.1875rem] font-extrabold"
      >
        {title}
      </h1>
      {end}
    </header>
  );
}
