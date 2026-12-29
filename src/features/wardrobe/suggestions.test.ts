import { describe, expect, it } from "vitest";
import {
  getAlsoWorks,
  getSuggestions,
  type MatchableItem,
} from "@/features/wardrobe/suggestions";

const palette = [
  { name: "pink", hex: "#f9c1ce", combinations: [1] },
  { name: "blue", hex: "#2050c0", combinations: [1] },
  { name: "near blue", hex: "#2858c4", combinations: [] },
  { name: "far blue", hex: "#4a78d8", combinations: [] },
];

function item(
  id: string,
  category: MatchableItem["category"],
  colorName: string,
): MatchableItem {
  return { id, category, colors: [{ position: 0, colorName }] };
}

const pinkTop = item("top", "top", "pink");
const blueBottom = item("bottom", "bottom", "blue");

describe("getSuggestions", () => {
  it("suggests a matching item with the palette colors behind it", () => {
    expect(getSuggestions(pinkTop, [blueBottom], palette)).toEqual([
      {
        item: blueBottom,
        distance: 0,
        palettePair: ["pink", "blue"],
        combinationId: 1,
      },
    ]);
  });

  it("skips items whose color does not match", () => {
    const farBottom = item("far", "bottom", "far blue");

    expect(getSuggestions(pinkTop, [farBottom], palette)).toEqual([]);
  });

  it.each([
    ["top", ["bottom", "outerwear", "shoes"]],
    ["bottom", ["top", "outerwear", "shoes"]],
    ["dress", ["outerwear", "shoes"]],
    ["outerwear", ["top", "bottom", "dress", "shoes"]],
    ["shoes", ["top", "bottom", "dress", "outerwear"]],
  ] as const)("combines %s only with compatible categories", (category, expected) => {
    const categories = [
      "top",
      "bottom",
      "dress",
      "outerwear",
      "shoes",
    ] as const;
    const others = categories.map((other) => item(other, other, "blue"));

    const result = getSuggestions(item("t", category, "pink"), others, palette);

    expect(result.map((s) => s.item.category)).toEqual(expected);
  });

  it("finds a near match from both garments", () => {
    const nearBottom = item("near", "bottom", "near blue");

    const fromTop = getSuggestions(pinkTop, [nearBottom], palette);
    const fromBottom = getSuggestions(nearBottom, [pinkTop], palette);

    expect(fromTop[0]?.palettePair).toEqual(["pink", "blue"]);
    expect(fromBottom[0]?.palettePair).toEqual(["blue", "pink"]);
    expect(fromBottom[0]?.distance).toBe(fromTop[0]?.distance);
    expect(fromTop[0]?.combinationId).toBe(1);
    expect(fromBottom[0]?.combinationId).toBe(1);
  });

  it("sorts by distance, keeping the wardrobe order on ties", () => {
    const near = item("near", "bottom", "near blue");
    const first = item("first", "shoes", "blue");
    const second = item("second", "bottom", "blue");

    const result = getSuggestions(pinkTop, [near, first, second], palette);

    expect(result.map((s) => s.item.id)).toEqual(["first", "second", "near"]);
  });

  it("uses only the main color", () => {
    const bottom: MatchableItem = {
      id: "two-colors",
      category: "bottom",
      colors: [
        { position: 1, colorName: "blue" },
        { position: 0, colorName: "far blue" },
      ],
    };

    expect(getSuggestions(pinkTop, [bottom], palette)).toEqual([]);
  });

  it("ignores missing or unknown colors", () => {
    const noColor: MatchableItem = {
      id: "none",
      category: "bottom",
      colors: [],
    };
    const unknown = item("unknown", "bottom", "nope");

    expect(getSuggestions(pinkTop, [noColor, unknown], palette)).toEqual([]);
    expect(getSuggestions(noColor, [pinkTop], palette)).toEqual([]);
  });
});

describe("getAlsoWorks", () => {
  const colors = [
    { name: "pink", hex: "#f9c1ce", combinations: [1] },
    { name: "blue", hex: "#2050c0", combinations: [1] },
    { name: "Ecru", hex: "#c2ae93", combinations: [] },
  ];
  const ecruBottom = item("ecru", "bottom", "Ecru");

  it("suggests what a rule pairs and Wada does not", () => {
    const suggestions = getSuggestions(pinkTop, [ecruBottom], colors);

    expect(suggestions).toEqual([]);
    expect(getAlsoWorks(pinkTop, [ecruBottom], colors, suggestions)).toEqual([
      { item: ecruBottom, harmony: "neutral" },
    ]);
  });

  it("leaves out the garments Wada already suggests", () => {
    const wardrobe = [blueBottom, ecruBottom];
    const suggestions = getSuggestions(pinkTop, wardrobe, colors);

    expect(
      getAlsoWorks(pinkTop, wardrobe, colors, suggestions).map(
        ({ item }) => item.id,
      ),
    ).toEqual(["ecru"]);
  });

  it("skips incompatible categories and the garment itself", () => {
    const ecruTop = item("other", "top", "Ecru");

    expect(getAlsoWorks(pinkTop, [pinkTop, ecruTop], colors, [])).toEqual([]);
  });
});
