import { describe, expect, it } from "vitest";
import colors from "@/lib/color/colors.json";
import {
  explainHarmony,
  findHarmony,
  harmonyLabel,
  isNeutral,
} from "@/lib/color/harmonies";

function wada(name: string) {
  const color = colors.find((candidate) => candidate.name === name);

  if (!color) throw new Error(`Unknown color: ${name}`);

  return color;
}

describe("findHarmony", () => {
  it.each([
    ["Dusky Green", "Venice Green", "tone"],
    ["Dusky Green", "Dusky Green", "tone"],
    ["Ecru", "Red", "neutral"],
    ["Dusky Green", "Light Glaucous Blue", "neighbor"],
    ["Dusky Green", "Cameo Pink", "contrast"],
  ])("%s with %s is %s", (first, second, expected) => {
    expect(findHarmony(wada(first), wada(second))).toBe(expected);
    expect(findHarmony(wada(second), wada(first))).toBe(expected);
  });

  it.each([
    // Vivid opposites are too loud.
    ["Red", "Sea Green"],
    // Same hue and almost the same lightness looks like a mistake.
    ["Dusky Green", "Deep Lyons Blue"],
    ["Lemon Yellow", "Spectrum Red"],
  ])("rejects %s with %s", (first, second) => {
    expect(findHarmony(wada(first), wada(second))).toBeNull();
  });

  it("knows every neutral of the Wada dictionary", () => {
    expect(colors.filter(isNeutral)).toHaveLength(12);
  });
});

describe("harmony texts", () => {
  it("says which of the two colors is the neutral", () => {
    const red = wada("Red");
    const ecru = wada("Ecru");

    expect(harmonyLabel("neutral", ecru)).toBe("Neutral");
    expect(harmonyLabel("neutral", red)).toBe("With a neutral");
    expect(explainHarmony("neutral", ecru, red)).toContain("Ecru");
    expect(explainHarmony("neutral", red, ecru)).toContain("Ecru");
  });
});
