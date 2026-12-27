import type { PaletteColorWithCombinations } from "@/lib/color/combinations";
import { findColorMatch } from "@/lib/color/match";
import type { itemCategoryEnum } from "@/lib/db/schema";

export type Category = (typeof itemCategoryEnum.enumValues)[number];

export type MatchableItem = {
  id: string;
  category: Category;
  colors: { position: number; wadaName: string }[];
};

export type Suggestion<T> = {
  item: T;
  distance: number;
  palettePair: [string, string];
};

const compatibleCategories: Record<Category, Category[]> = {
  top: ["bottom", "outerwear", "shoes"],
  bottom: ["top", "outerwear", "shoes"],
  dress: ["outerwear", "shoes"],
  outerwear: ["top", "bottom", "dress", "shoes"],
  shoes: ["top", "bottom", "dress", "outerwear"],
};

export function getSuggestions<T extends MatchableItem>(
  target: T,
  items: T[],
  palette: PaletteColorWithCombinations[],
): Suggestion<T>[] {
  const colorByName = new Map(palette.map((color) => [color.name, color]));

  function getMainColor(item: MatchableItem) {
    const name = item.colors.find((color) => color.position === 0)?.wadaName;
    return name ? colorByName.get(name) : undefined;
  }

  const targetColorName = target.colors.find(
    (color) => color.position === 0,
  )?.wadaName;

  if (!targetColorName) return [];

  const targetColor = getMainColor(target);

  if (!targetColor) return [];

  return items
    .flatMap((item): Suggestion<T>[] => {
      if (!compatibleCategories[target.category].includes(item.category)) {
        return [];
      }

      const itemColorName = item.colors.find(
        (color) => color.position === 0,
      )?.wadaName;

      if (!itemColorName) return [];

      const itemColor = getMainColor(item);

      if (!itemColor) return [];

      const forward = findColorMatch(targetColor, itemColor, palette);
      const backward = findColorMatch(itemColor, targetColor, palette);

      if (forward && (!backward || forward.distance <= backward.distance)) {
        return [
          {
            item,
            distance: forward.distance,
            palettePair: [targetColor.name, forward.partnerName],
          },
        ];
      }

      if (backward) {
        return [
          {
            item,
            distance: backward.distance,
            palettePair: [backward.partnerName, itemColor.name],
          },
        ];
      }

      return [];
    })
    .sort((a, b) => a.distance - b.distance);
}
