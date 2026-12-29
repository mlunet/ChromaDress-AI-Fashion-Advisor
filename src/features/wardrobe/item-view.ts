import {
  type AlsoWorks,
  type Category,
  compatibleCategories,
  type MatchableItem,
  type Suggestion,
} from "@/features/wardrobe/suggestions";
import type { PaletteColorWithCombinations } from "@/lib/color/combinations";
import {
  explainHarmony,
  type Harmony,
  harmonyLabel,
} from "@/lib/color/harmonies";
import type { ColorIdea } from "@/lib/color/ideas";
import { itemCategoryEnum } from "@/lib/db/schema";

export type PaletteBlock = {
  name: string;
  hex: string;
  shown: boolean;
};

export type CombinationView = {
  /* Null when the pair does not come from a Wada combination. */
  id: number | null;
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

export type AlsoWorksView = MatchView & {
  reason: string;
};

export type ColorIdeaView = {
  name: string;
  hex: string;
  reason: string;
  combination: CombinationView;
  /* What to add to the wardrobe to see this pairing with a real photo. */
  hint: string;
};

export type ItemView = {
  id: string;
  category: Category;
  title: string;
  subtitle: string | null;
  combination: CombinationView;
  matches: MatchView[];
  alsoWorks: AlsoWorksView[];
  ideas: ColorIdeaView[];
};

const CATEGORY_LABELS: Record<Category, string> = {
  top: "top",
  bottom: "bottoms",
  dress: "dress",
  outerwear: "outerwear",
  shoes: "shoes",
};

/* How each category reads inside a list of garments to look for. */
const WANTED_LABELS: Record<Category, string> = {
  top: "a top",
  bottom: "bottoms",
  dress: "a dress",
  outerwear: "outerwear",
  shoes: "shoes",
};

function buildHint(category: Category, colorName: string): string {
  const wanted = new Intl.ListFormat("en-GB", { type: "disjunction" }).format(
    compatibleCategories[category].map((other) => WANTED_LABELS[other]),
  );

  return `Add ${wanted} in ${colorName} to see the pairing under Also works.`;
}

function getMainColorName(item: MatchableItem): string | undefined {
  return item.colors.find((color) => color.position === 0)?.colorName;
}

const HARMONY_ORDER: Harmony[] = ["tone", "neighbor", "contrast", "neutral"];

function categoryIndex(category: Category): number {
  return itemCategoryEnum.enumValues.indexOf(category);
}

function buildHarmonyView(
  harmony: Harmony,
  own: PaletteColorWithCombinations,
  other: PaletteColorWithCombinations,
): CombinationView {
  const colors = own.name === other.name ? [own] : [own, other];

  return {
    id: null,
    explanation: explainHarmony(harmony, own, other),
    blocks: colors.map(({ name, hex }) => ({ name, hex, shown: true })),
  };
}

function buildAlsoWorks(
  own: PaletteColorWithCombinations,
  alsoWorks: AlsoWorks<NamedItem>[],
  palette: PaletteColorWithCombinations[],
): AlsoWorksView[] {
  const ordered = [...alsoWorks].sort(
    (a, b) =>
      categoryIndex(a.item.category) - categoryIndex(b.item.category) ||
      HARMONY_ORDER.indexOf(a.harmony) - HARMONY_ORDER.indexOf(b.harmony),
  );

  return ordered.flatMap(({ item, harmony }): AlsoWorksView[] => {
    const name = getMainColorName(item);
    const color = palette.find((candidate) => candidate.name === name);

    if (!color) return [];

    return [
      {
        id: item.id,
        name: item.name,
        category: item.category,
        colorName: color.name,
        reason: harmonyLabel(harmony, color),
        combination: buildHarmonyView(harmony, own, color),
      },
    ];
  });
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
  alsoWorks: AlsoWorks<NamedItem>[] = [],
  ideas: ColorIdea[] = [],
): ItemView | null {
  const itemColorName = getMainColorName(item);

  if (!itemColorName) return null;

  const itemColor = palette.find((color) => color.name === itemColorName);

  if (!itemColor) return null;

  const orderedSuggestions = [...suggestions].sort(
    (a, b) =>
      categoryIndex(a.item.category) - categoryIndex(b.item.category) ||
      a.distance - b.distance,
  );

  const firstSuggestion = orderedSuggestions[0];

  const alsoWorksViews = buildAlsoWorks(itemColor, alsoWorks, palette);

  const wadaCombination = firstSuggestion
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

  // Colors added by the app have no Wada combination to start from.
  const combination = wadaCombination ??
    alsoWorksViews[0]?.combination ?? {
      id: null,
      explanation: "Not one of Wada's colors: it is paired by color rules.",
      blocks: [{ name: itemColor.name, hex: itemColor.hex, shown: true }],
    };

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
    alsoWorks: alsoWorksViews,
    ideas: ideas.map(({ color, harmony }) => ({
      name: color.name,
      hex: color.hex,
      reason: harmonyLabel(harmony, color),
      combination: buildHarmonyView(harmony, itemColor, color),
      hint: buildHint(item.category, color.name),
    })),
  };
}
