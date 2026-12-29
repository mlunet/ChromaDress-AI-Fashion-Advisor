"use client";

import Link from "next/link";
import { type MouseEvent, type ReactNode, useState } from "react";
import { DeleteSelected } from "@/features/wardrobe/delete-selected";
import {
  filterByCategory,
  getAvailableCategories,
} from "@/features/wardrobe/filter";
import { ItemPhoto } from "@/features/wardrobe/item-photo";
import {
  addSelected,
  getSelectedItems,
  toggleSelected,
} from "@/features/wardrobe/selection";
import type { Category } from "@/features/wardrobe/suggestions";
import { WardrobeHeader } from "@/features/wardrobe/wardrobe-header";

export type WardrobeCard = {
  id: string;
  name: string | null;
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

const HEADER_BUTTON =
  "min-h-11 shrink-0 cursor-pointer rounded-full bg-surface px-4 text-[0.9375rem] font-medium";

function SelectionMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute top-2 right-2 flex size-7 items-center justify-center rounded-full border-2 ${
        selected
          ? "border-foreground bg-foreground text-background"
          : "border-foreground/60 bg-background/80"
      }`}
    >
      {selected && (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 13 4 4L19 7" />
        </svg>
      )}
    </span>
  );
}

type CardProps = { item: WardrobeCard; eager: boolean; selected?: boolean };

/* "selected" is undefined outside the selection. */
function CardContent({ item, eager, selected }: CardProps) {
  return (
    <>
      <span className="relative block">
        <ItemPhoto
          id={item.id}
          alt=""
          eager={eager}
          className={`aspect-4/5 rounded-[0.875rem] ${selected ? "ring-2 ring-foreground" : ""}`}
        />
        {selected !== undefined && <SelectionMark selected={selected} />}
      </span>
      <span
        className={`mt-1.5 block text-xs wrap-break-word text-muted ${item.name ? "" : "capitalize"}`}
      >
        {item.name ?? item.category}
      </span>
      <span className="flex items-start gap-1.5 text-sm font-extrabold">
        <span
          aria-hidden="true"
          className="mt-1 size-3 shrink-0 rounded-full border border-foreground/15"
          style={{ backgroundColor: item.hex }}
        />
        {item.colorName}
      </span>
    </>
  );
}

export function WardrobeItems({
  items,
  account,
}: {
  items: WardrobeCard[];
  account: ReactNode;
}) {
  const [category, setCategory] = useState<Category | null>(null);
  // null outside the selection, the chosen ids inside it.
  const [selection, setSelection] = useState<string[] | null>(null);

  const categories = getAvailableCategories(items);

  const activeCategory =
    category !== null && categories.includes(category) ? category : null;

  const visibleItems = filterByCategory(items, activeCategory);

  const selectedIds = getSelectedItems(items, selection ?? []).map(
    (item) => item.id,
  );
  const selecting = selection !== null;

  /*
   * Android sends "contextmenu" after a long press, so no timer is needed.
   * iOS does not send it: there the "Select" button is the way in.
   * A right click sends it too, and keeps the browser menu.
   */
  function handleLongPress(event: MouseEvent, id: string) {
    const { pointerType } = event.nativeEvent as PointerEvent;

    if (pointerType === "mouse") return;

    event.preventDefault();
    setSelection((current) => addSelected(current, id));
  }

  return (
    <div
      className={`flex flex-col gap-3 ${selecting ? "-mb-4 min-h-[calc(100dvh-var(--bottom-bar-height)-1rem)]" : ""}`}
    >
      {selecting ? (
        <WardrobeHeader
          title={`${selectedIds.length} selected`}
          start={
            <button
              type="button"
              onClick={() => setSelection(null)}
              className={HEADER_BUTTON}
            >
              Cancel
            </button>
          }
        />
      ) : (
        <WardrobeHeader
          end={
            <>
              <button
                type="button"
                onClick={() => setSelection([])}
                className={HEADER_BUTTON}
              >
                Select
              </button>
              {account}
            </>
          }
        />
      )}

      <div className="-mx-2 flex shrink-0 gap-1 overflow-x-auto px-2 py-1">
        <FilterChip
          label="All"
          selected={activeCategory === null}
          onClick={() => setCategory(null)}
        />

        {categories.map((option) => (
          <FilterChip
            key={option}
            label={FILTER_LABELS[option]}
            selected={activeCategory === option}
            onClick={() => setCategory(option)}
          />
        ))}
      </div>

      <ul className="grid grid-cols-2 gap-x-2 gap-y-4 pb-1 sm:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((item, index) => (
          <li key={item.id}>
            {selecting ? (
              <button
                type="button"
                aria-pressed={selectedIds.includes(item.id)}
                onClick={() => setSelection(toggleSelected(selection, item.id))}
                onContextMenu={(event) => handleLongPress(event, item.id)}
                className="block w-full cursor-pointer rounded-[0.875rem] text-left select-none"
              >
                <CardContent
                  item={item}
                  eager={index < 4}
                  selected={selectedIds.includes(item.id)}
                />
              </button>
            ) : (
              <Link
                href={`/wardrobe/${item.id}`}
                onContextMenu={(event) => handleLongPress(event, item.id)}
                className="block select-none"
              >
                <CardContent item={item} eager={index < 4} />
              </Link>
            )}
          </li>
        ))}
      </ul>

      {selecting && (
        <DeleteSelected
          itemIds={selectedIds}
          onDeleted={() => setSelection(null)}
        />
      )}
    </div>
  );
}
