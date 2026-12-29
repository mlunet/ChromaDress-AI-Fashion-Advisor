import type { Category } from "@/features/wardrobe/suggestions";
import type { PaletteColor } from "@/lib/color/nearest";

export type EditableItem = {
  id: string;
  name: string | null;
  category: Category;
  colors: { position: number; colorName: string; detectedHex: string }[];
};

export type EditView<C extends PaletteColor> = {
  id: string;
  name: string;
  category: Category;
  detectedHex: string;
  color: C;
};

export function buildEditView<C extends PaletteColor>(
  item: EditableItem,
  palette: C[],
): EditView<C> | null {
  const mainColor = item.colors.find((color) => color.position === 0);

  if (!mainColor) return null;

  const color = palette.find(
    (paletteColor) => paletteColor.name === mainColor.colorName,
  );

  if (!color) return null;

  return {
    id: item.id,
    name: item.name ?? "",
    category: item.category,
    detectedHex: mainColor.detectedHex,
    color,
  };
}
