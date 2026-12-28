import Link from "next/link";
import { getItems } from "@/features/wardrobe/queries";
import {
  type WardrobeCard,
  WardrobeItems,
} from "@/features/wardrobe/wardrobe-items";
import colors from "@/lib/color/colors.json";

const HEX_BY_NAME = new Map(colors.map((color) => [color.name, color.hex]));

export async function WardrobeGrid() {
  const items = await getItems();

  if (items.length === 0) {
    return (
      <p>
        Your wardrobe is empty.{" "}
        <Link href="/analyze" className="underline">
          Add your first item
        </Link>
      </p>
    );
  }

  const wardrobeCards: WardrobeCard[] = items.map((item) => {
    const mainColor = item.colors.find((color) => color.position === 0);

    return {
      id: item.id,
      category: item.category,
      colorName: mainColor?.wadaName ?? "",
      hex: mainColor ? HEX_BY_NAME.get(mainColor.wadaName) : undefined,
    };
  });

  return <WardrobeItems items={wardrobeCards} />;
}
