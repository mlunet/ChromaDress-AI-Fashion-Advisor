import { describe, expect, it } from "vitest";
import { buildItemView, type NamedItem } from "@/features/wardrobe/item-view";
import type { Suggestion } from "@/features/wardrobe/suggestions";

const palette = [
  { name: "pink", hex: "#f9c1ce", combinations: [1, 2] },
  { name: "blue", hex: "#2050c0", combinations: [1] },
  { name: "green", hex: "#208040", combinations: [2] },
  { name: "near blue", hex: "#2858c4", combinations: [] },
];

function item(
  id: string,
  category: NamedItem["category"],
  colorName: string,
  name: string | null = null,
): NamedItem {
  return { id, category, name, colors: [{ position: 0, colorName }] };
}

function suggestion(
  match: NamedItem,
  palettePair: [string, string],
  combinationId: number,
  distance = 0,
): Suggestion<NamedItem> {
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
      subtitle: null,
      combination: {
        id: 1,
        explanation: "Wada combination 1",
        blocks: [
          { ...pink, shown: true },
          { ...blue, shown: false },
        ],
      },
      matches: [],
      ideas: [],
      alsoWorks: [],
    });
  });

  it("describes a match with its own color and widens both blocks", () => {
    const bottom = item("bottom", "bottom", "near blue");
    const found = suggestion(bottom, ["pink", "blue"], 1, 2);

    expect(buildItemView(pinkTop, [found], palette)?.matches).toEqual([
      {
        id: "bottom",
        name: null,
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

  it("uses the name as title, with color and category below", () => {
    const named = item("b", "bottom", "blue", "Work trousers");
    const view = buildItemView(named, [], palette);

    expect(view?.title).toBe("Work trousers");
    expect(view?.subtitle).toBe("blue bottoms");
  });

  it("carries the name of each match", () => {
    const jeans = item("b", "bottom", "blue", "Jeans");
    const found = suggestion(jeans, ["pink", "blue"], 1);

    expect(buildItemView(pinkTop, [found], palette)?.matches[0].name).toBe(
      "Jeans",
    );
  });

  it("describes what else works with a two-color pair", () => {
    const bottom = item("b", "bottom", "Ecru");
    const colors = [
      ...palette,
      { name: "Ecru", hex: "#c2ae93", combinations: [] },
    ];

    const view = buildItemView(pinkTop, [], colors, [
      { item: bottom, harmony: "neutral" },
    ]);

    expect(view?.alsoWorks).toEqual([
      {
        id: "b",
        name: null,
        category: "bottom",
        colorName: "Ecru",
        reason: "Neutral",
        combination: {
          id: null,
          explanation: "Ecru is a neutral: it goes with most colors.",
          blocks: [
            { ...pink, shown: true },
            { name: "Ecru", hex: "#c2ae93", shown: true },
          ],
        },
      },
    ]);
  });

  it("orders what else works by category, then by kind", () => {
    const view = buildItemView(pinkTop, [], palette, [
      { item: item("s", "shoes", "green"), harmony: "tone" },
      { item: item("b1", "bottom", "blue"), harmony: "neutral" },
      { item: item("b2", "bottom", "green"), harmony: "tone" },
    ]);

    expect(view?.alsoWorks.map((m) => m.id)).toEqual(["b2", "b1", "s"]);
  });

  it("still shows a garment whose color has no Wada combination", () => {
    const top = item("t", "top", "near blue");

    expect(buildItemView(top, [], palette)?.combination).toEqual({
      id: null,
      explanation: "Not one of Wada's colors: it is paired by color rules.",
      blocks: [{ name: "near blue", hex: "#2858c4", shown: true }],
    });
  });

  it("describes the colors to look for", () => {
    const top = item("t", "top", "pink");
    const color = {
      name: "Mauve",
      hex: "#a8798c",
      swatch: 4,
      combinations: [],
    };

    const view = buildItemView(
      top,
      [],
      palette,
      [],
      [{ color, harmony: "contrast" }],
    );

    expect(view?.ideas).toEqual([
      {
        name: "Mauve",
        hex: "#a8798c",
        reason: "Soft contrast",
        combination: {
          id: null,
          explanation:
            "Soft contrast: nearly opposite colors, one of them muted.",
          blocks: [
            { name: "pink", hex: "#f9c1ce", shown: true },
            { name: "Mauve", hex: "#a8798c", shown: true },
          ],
        },
        hint: "Add bottoms, outerwear or shoes in Mauve to see the pairing under Also works.",
      },
    ]);
  });
});
