import type {
  Category,
  MatchableItem,
  Suggestion,
} from "@/features/wardrobe/suggestions";
import type { PaletteColorWithCombinations } from "@/lib/color/combinations";
import { itemCategoryEnum } from "@/lib/db/schema";

export type PaletteBlock = {
  name: string;
  hex: string;
  shown: boolean;
};

export type CombinationView = {
  id: number;
  explanation: string;
  blocks: PaletteBlock[];
};

export type NamedItem = MatchableItem & {
  name: string | null;
};

export type MatchView = {
  id: string;
  name: string | null;
  category: Category;
  colorName: string;
  combination: CombinationView;
};

export type ItemView = {
  id: string;
  category: Category;
  title: string;
  subtitle: string | null;
  combination: CombinationView;
  matches: MatchView[];
};

const CATEGORY_LABELS: Record<Category, string> = {
  top: "top",
  bottom: "bottoms",
  dress: "dress",
  outerwear: "outerwear",
  shoes: "shoes",
};

function getMainColorName(item: MatchableItem): string | undefined {
  return item.colors.find((color) => color.position === 0)?.wadaName;
}

function buildCombinationView(
  combinationId: number,
  widenedNames: string[],
  distance: number,
  palette: PaletteColorWithCombinations[],
): CombinationView | null {
  const colors = palette.filter((color) =>
    color.combinations.includes(combinationId),
  );

  if (colors.length === 0) return null;

  return {
    id: combinationId,
    explanation:
      distance === 0
        ? `Wada combination ${combinationId}`
        : `Close to Wada combination ${combinationId}`,
    blocks: colors.map((color) => ({
      name: color.name,
      hex: color.hex,
      shown: widenedNames.includes(color.name),
    })),
  };
}

export function buildItemView(
  item: NamedItem,
  suggestions: Suggestion<NamedItem>[],
  palette: PaletteColorWithCombinations[],
): ItemView | null {
  const itemColorName = getMainColorName(item);

  if (!itemColorName) return null;

  const itemColor = palette.find((color) => color.name === itemColorName);

  if (!itemColor) return null;

  const categoryOrder = new Map(
    itemCategoryEnum.enumValues.map((category, index) => [category, index]),
  );

  const orderedSuggestions = [...suggestions].sort((a, b) => {
    const categoryDifference =
      (categoryOrder.get(a.item.category) ?? Infinity) -
      (categoryOrder.get(b.item.category) ?? Infinity);

    return categoryDifference || a.distance - b.distance;
  });

  const firstSuggestion = orderedSuggestions[0];

  const combination = firstSuggestion
    ? buildCombinationView(
        firstSuggestion.combinationId,
        [firstSuggestion.palettePair[0]],
        firstSuggestion.distance,
        palette,
      )
    : buildCombinationView(
        itemColor.combinations[0],
        [itemColorName],
        0,
        palette,
      );

  if (!combination) return null;

  const matches: MatchView[] = [];

  for (const suggestion of orderedSuggestions) {
    const matchedItem = suggestion.item;
    const matchedColorName = getMainColorName(matchedItem);

    if (!matchedColorName) continue;

    const matchedColor = palette.find(
      (color) => color.name === matchedColorName,
    );

    if (!matchedColor) continue;

    const matchCombination = buildCombinationView(
      suggestion.combinationId,
      suggestion.palettePair,
      suggestion.distance,
      palette,
    );

    if (!matchCombination) continue;

    matches.push({
      id: matchedItem.id,
      name: matchedItem.name,
      category: matchedItem.category,
      colorName: matchedColor.name,
      combination: matchCombination,
    });
  }

  return {
    id: item.id,
    category: item.category,
    title: item.name ?? `${itemColor.name} ${CATEGORY_LABELS[item.category]}`,
    subtitle: item.name
      ? `${itemColor.name} ${CATEGORY_LABELS[item.category]}`
      : null,
    combination,
    matches,
  };
}
