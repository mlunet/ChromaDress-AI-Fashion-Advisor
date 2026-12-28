import { describe, expect, it } from "vitest";
import { buildItemView } from "@/features/wardrobe/item-view";
import type {
  MatchableItem,
  Suggestion,
} from "@/features/wardrobe/suggestions";

const palette = [
  { name: "pink", hex: "#f9c1ce", combinations: [1, 2] },
  { name: "blue", hex: "#2050c0", combinations: [1] },
  { name: "green", hex: "#208040", combinations: [2] },
  { name: "near blue", hex: "#2858c4", combinations: [] },
];

function item(
  id: string,
  category: MatchableItem["category"],
  wadaName: string,
): MatchableItem {
  return { id, category, colors: [{ position: 0, wadaName }] };
}

function suggestion(
  match: MatchableItem,
  palettePair: [string, string],
  combinationId: number,
  distance = 0,
): Suggestion<MatchableItem> {
  return { item: match, palettePair, combinationId, distance };
}

const pinkTop = item("top", "top", "pink");
const pink = { name: "pink", hex: "#f9c1ce" };
const blue = { name: "blue", hex: "#2050c0" };
const green = { name: "green", hex: "#208040" };

describe("buildItemView", () => {
  it("names the garment with its color and category", () => {
    const bottom = item("b", "bottom", "blue");

    expect(buildItemView(pinkTop, [], palette)?.title).toBe("pink top");
    expect(buildItemView(bottom, [], palette)?.title).toBe("blue bottoms");
  });

  it("shows the color's first combination when nothing matches", () => {
    expect(buildItemView(pinkTop, [], palette)).toEqual({
      id: "top",
      category: "top",
      title: "pink top",
      combination: {
        id: 1,
        explanation: "Wada combination 1",
        blocks: [
          { ...pink, shown: true },
          { ...blue, shown: false },
        ],
      },
      matches: [],
    });
  });

  it("describes a match with its own color and widens both blocks", () => {
    const bottom = item("bottom", "bottom", "near blue");
    const found = suggestion(bottom, ["pink", "blue"], 1, 2);

    expect(buildItemView(pinkTop, [found], palette)?.matches).toEqual([
      {
        id: "bottom",
        category: "bottom",
        colorName: "near blue",
        combination: {
          id: 1,
          explanation: "Close to Wada combination 1",
          blocks: [
            { ...pink, shown: true },
            { ...blue, shown: true },
          ],
        },
      },
    ]);
  });

  it("starts from the first match, widening only the garment", () => {
    const shoes = item("shoes", "shoes", "green");
    const found = suggestion(shoes, ["pink", "green"], 2);

    expect(buildItemView(pinkTop, [found], palette)?.combination).toEqual({
      id: 2,
      explanation: "Wada combination 2",
      blocks: [
        { ...pink, shown: true },
        { ...green, shown: false },
      ],
    });
  });

  it("orders matches by category, closest first within each", () => {
    const found = [
      suggestion(item("s", "shoes", "green"), ["pink", "green"], 2),
      suggestion(item("b1", "bottom", "blue"), ["pink", "blue"], 1),
      suggestion(item("o", "outerwear", "blue"), ["pink", "blue"], 1, 1),
      suggestion(item("b2", "bottom", "near blue"), ["pink", "blue"], 1, 2),
    ];

    const view = buildItemView(pinkTop, found, palette);

    expect(view?.matches.map((m) => m.id)).toEqual(["b1", "b2", "o", "s"]);
    expect(view?.combination.id).toBe(1);
  });

  it("returns null when the garment color is unknown", () => {
    const unknown = item("x", "top", "nope");

    expect(buildItemView(unknown, [], palette)).toBeNull();
  });

  it("starts from a close first match with the palette color for the garment", () => {
    const nearBottom = item("near", "bottom", "near blue");
    const found = suggestion(pinkTop, ["blue", "pink"], 1, 2);

    expect(buildItemView(nearBottom, [found], palette)?.combination).toEqual({
      id: 1,
      explanation: "Close to Wada combination 1",
      blocks: [
        { ...pink, shown: false },
        { ...blue, shown: true },
      ],
    });
  });
});
