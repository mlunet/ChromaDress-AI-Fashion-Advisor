import { describe, expect, it } from "vitest";
import { findHarmony } from "@/lib/color/harmonies";
import { getColorIdeas } from "@/lib/color/ideas";
import { COLORS, EXTRA_COLORS } from "@/lib/color/palette";

function color(name: string) {
  const found = COLORS.find((candidate) => candidate.name === name);
  if (!found) throw new Error(`Unknown color: ${name}`);

  return found;
}

describe("getColorIdeas", () => {
  it("offers at most one color for each rule", () => {
    for (const own of COLORS) {
      const ideas = getColorIdeas(own, new Set());
      const harmonies = ideas.map((idea) => idea.harmony);

      expect(ideas.length, own.name).toBeLessThanOrEqual(4);

      if (!harmonies.every((harmony) => harmony === "neutral")) {
        expect(new Set(harmonies).size, own.name).toBe(harmonies.length);
      }
    }
  });

  it("only offers added colors that really work with the garment", () => {
    for (const own of COLORS) {
      for (const idea of getColorIdeas(own, new Set())) {
        expect(EXTRA_COLORS).toContain(idea.color);
        expect(idea.color.name).not.toBe(own.name);
        expect(findHarmony(own, idea.color)).toBe(idea.harmony);
      }
    }
  });

  it("offers different color families for a neutral garment", () => {
    const ideas = getColorIdeas(color("Black"), new Set());
    const families = ideas.map((idea) => idea.color.swatch);

    expect(ideas).toHaveLength(4);
    expect(new Set(families).size).toBe(4);
  });

  it("skips colors already in the wardrobe", () => {
    const own = color("Dusky Green");
    const [first] = getColorIdeas(own, new Set());
    const next = getColorIdeas(own, new Set([first.color.name]));

    expect(next.map((idea) => idea.color.name)).not.toContain(first.color.name);
  });
});
