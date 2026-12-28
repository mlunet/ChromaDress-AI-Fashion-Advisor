"use client";

import Link from "next/link";
import { useState } from "react";
import { DeleteItemButton } from "@/features/wardrobe/delete-item-button";
import {
  filterByCategory,
  getAvailableCategories,
} from "@/features/wardrobe/filter";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import type { Category } from "@/features/wardrobe/suggestions";

export type WardrobeCard = {
  id: string;
  category: Category;
  colorName: string;
  hex: string | undefined;
};

const FILTER_LABELS: Record<Category, string> = {
  top: "Tops",
  bottom: "Bottoms",
  dress: "Dresses",
  outerwear: "Outerwear",
  shoes: "Shoes",
};

type ChipProps = { label: string; selected: boolean; onClick: () => void };

function FilterChip({ label, selected, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-11 shrink-0 cursor-pointer rounded-full px-3.5 text-sm ${
        selected ? "bg-surface font-extrabold" : "font-medium text-muted"
      }`}
    >
      {label}
    </button>
  );
}

export function WardrobeItems({ items }: { items: WardrobeCard[] }) {
  const [selected, setSelected] = useState<Category | null>(null);

  const categories = getAvailableCategories(items);

  const activeCategory =
    selected !== null && categories.includes(selected) ? selected : null;

  const visibleItems = filterByCategory(items, activeCategory);

  return (
    <div className="space-y-3">
      <div className="-mx-2 flex gap-1 overflow-x-auto px-2 py-1">
        <FilterChip
          label="All"
          selected={activeCategory === null}
          onClick={() => setSelected(null)}
        />

        {categories.map((category) => (
          <FilterChip
            key={category}
            label={FILTER_LABELS[category]}
            selected={activeCategory === category}
            onClick={() => setSelected(category)}
          />
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((item, index) => (
          <li key={item.id} className="space-y-2">
            <Link href={`/wardrobe/${item.id}`} className="block">
              <ItemPhoto
                id={item.id}
                alt=""
                eager={index < 4}
                className="aspect-4/5 rounded-[0.875rem]"
              />
              <span className="mt-1.5 block text-xs text-muted capitalize">
                {item.category}
              </span>
              <span className="flex items-start gap-1.5 text-sm font-extrabold">
                <span
                  aria-hidden="true"
                  className="mt-1 size-3 shrink-0 rounded-full border border-foreground/15"
                  style={{ backgroundColor: item.hex }}
                />
                {item.colorName}
              </span>
            </Link>

            {/* Temporary: removed when delete moves to the garment screen. */}
            <DeleteItemButton itemId={item.id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
