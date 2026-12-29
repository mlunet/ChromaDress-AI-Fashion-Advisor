import type { PaletteColorWithCombinations } from "@/lib/color/combinations";
import { findHarmony, type Harmony } from "@/lib/color/harmonies";
import { findColorMatch } from "@/lib/color/match";
import type { itemCategoryEnum } from "@/lib/db/schema";

export type Category = (typeof itemCategoryEnum.enumValues)[number];

export type MatchableItem = {
  id: string;
  category: Category;
  colors: { position: number; colorName: string }[];
};

export type Suggestion<T> = {
  item: T;
  distance: number;
  palettePair: [string, string];
  combinationId: number;
};

export const compatibleCategories: Record<Category, Category[]> = {
  top: ["bottom", "outerwear", "shoes"],
  bottom: ["top", "outerwear", "shoes"],
  dress: ["outerwear", "shoes"],
  outerwear: ["top", "bottom", "dress", "shoes"],
  shoes: ["top", "bottom", "dress", "outerwear"],
};

export type AlsoWorks<T> = {
  item: T;
  harmony: Harmony;
};

function findMainColor(
  item: MatchableItem,
  palette: PaletteColorWithCombinations[],
): PaletteColorWithCombinations | undefined {
  const name = item.colors.find((color) => color.position === 0)?.colorName;

  return palette.find((color) => color.name === name);
}

export function getSuggestions<T extends MatchableItem>(
  target: T,
  items: T[],
  palette: PaletteColorWithCombinations[],
): Suggestion<T>[] {
  const targetColor = findMainColor(target, palette);

  if (!targetColor) return [];

  return items
    .flatMap((item): Suggestion<T>[] => {
      if (!compatibleCategories[target.category].includes(item.category)) {
        return [];
      }

      const itemColor = findMainColor(item, palette);

      if (!itemColor) return [];

      const forward = findColorMatch(targetColor, itemColor, palette);
      const backward = findColorMatch(itemColor, targetColor, palette);

      if (forward && (!backward || forward.distance <= backward.distance)) {
        return [
          {
            item,
            distance: forward.distance,
            palettePair: [targetColor.name, forward.partnerName],
            combinationId: forward.combinationId,
          },
        ];
      }

      if (backward) {
        return [
          {
            item,
            distance: backward.distance,
            palettePair: [backward.partnerName, itemColor.name],
            combinationId: backward.combinationId,
          },
        ];
      }

      return [];
    })
    .sort((a, b) => a.distance - b.distance);
}

/* Wearable garments that Wada does not pair, but a harmony rule does. */
export function getAlsoWorks<T extends MatchableItem>(
  target: T,
  items: T[],
  palette: PaletteColorWithCombinations[],
  suggestions: Suggestion<T>[],
): AlsoWorks<T>[] {
  const targetColor = findMainColor(target, palette);

  if (!targetColor) return [];

  const suggested = new Set(suggestions.map(({ item }) => item.id));

  return items.flatMap((item): AlsoWorks<T>[] => {
    if (
      suggested.has(item.id) ||
      !compatibleCategories[target.category].includes(item.category)
    ) {
      return [];
    }

    const itemColor = findMainColor(item, palette);
    const harmony = itemColor && findHarmony(targetColor, itemColor);

    return harmony ? [{ item, harmony }] : [];
  });
}
