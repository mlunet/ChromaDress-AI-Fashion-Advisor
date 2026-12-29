import Link from "next/link";
import type { ReactNode } from "react";
import { getItems } from "@/features/wardrobe/queries";
import { WardrobeHeader } from "@/features/wardrobe/wardrobe-header";
import {
  type WardrobeCard,
  WardrobeItems,
} from "@/features/wardrobe/wardrobe-items";
import { COLORS } from "@/lib/color/palette";

const HEX_BY_NAME = new Map(COLORS.map((color) => [color.name, color.hex]));

export async function WardrobeGrid({ account }: { account: ReactNode }) {
  const items = await getItems();

  if (items.length === 0) {
    return (
      <>
        <WardrobeHeader end={account} />
        <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-surface">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-11"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 6a2 2 0 1 0-4 0c0 1.7.7 3 2 4l8 4.4a2 2 0 0 1 1 1.8v.8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-.8a2 2 0 0 1 1-1.8l8-4.4" />
            </svg>
          </span>
          <h2 className="mt-2 text-[1.1875rem] font-extrabold">
            Your wardrobe is empty
          </h2>
          <p className="mb-3 text-sm text-muted">
            Photograph a garment to find its color and see what goes with it.
          </p>
          <Link href="/analyze" className="button-primary">
            Add your first garment
          </Link>
        </div>
      </>
    );
  }

  const wardrobeCards: WardrobeCard[] = items.map((item) => {
    const mainColor = item.colors.find((color) => color.position === 0);

    return {
      id: item.id,
      name: item.name,
      category: item.category,
      colorName: mainColor?.colorName ?? "",
      hex: mainColor ? HEX_BY_NAME.get(mainColor.colorName) : undefined,
    };
  });

  return <WardrobeItems items={wardrobeCards} account={account} />;
}
