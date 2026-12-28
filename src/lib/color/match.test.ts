import { describe, expect, it } from "vitest";
import colors from "@/lib/color/colors.json";
import { findColorMatch } from "@/lib/color/match";

const pink = { name: "pink", hex: "#f9c1ce", combinations: [1, 2] };
const blue = { name: "blue", hex: "#2050c0", combinations: [1] };
const nearBlue = { name: "near blue", hex: "#2858c4", combinations: [] };
const otherBlue = { name: "other blue", hex: "#3060c8", combinations: [] };
const farBlue = { name: "far blue", hex: "#4a78d8", combinations: [] };
const green = { name: "green", hex: "#208040", combinations: [2] };
const palette = [pink, blue, nearBlue, otherBlue, farBlue, green];

describe("findColorMatch", () => {
  it("matches a color that shares a palette with the target", () => {
    expect(findColorMatch(pink, blue, palette)).toEqual({
      partnerName: "blue",
      distance: 0,
      combinationId: 1,
    });
  });

  it("matches a color very close to a palette partner", () => {
    const match = findColorMatch(pink, nearBlue, palette);

    expect(match?.partnerName).toBe("blue");
    expect(match?.distance).toBeGreaterThan(0);
    expect(match?.distance).toBeLessThanOrEqual(5);
  });

  it("returns null when every partner is too far", () => {
    expect(findColorMatch(pink, farBlue, palette)).toBeNull();
  });

  it("accepts a custom tolerance", () => {
    expect(findColorMatch(pink, nearBlue, palette, 0)).toBeNull();
    expect(findColorMatch(pink, farBlue, palette, 20)).not.toBeNull();
  });

  it("picks the closest partner", () => {
    const purple = { name: "purple", hex: "#800080", combinations: [3] };
    const first = { ...otherBlue, combinations: [3] };
    const second = { ...blue, combinations: [3] };

    const match = findColorMatch(purple, blue, [purple, first, second], 20);

    expect(match?.partnerName).toBe("blue");
  });

  it("does not count the target as its own partner", () => {
    expect(findColorMatch(pink, pink, palette)).toBeNull();
  });

  it("returns null when the target has no combinations", () => {
    expect(findColorMatch(nearBlue, blue, palette)).toBeNull();
  });

  it("works with the Wada dictionary", () => {
    const byName = (name: string) => {
      const color = colors.find((c) => c.name === name);
      if (!color) throw new Error(`Missing color: ${name}`);
      return color;
    };

    const match = findColorMatch(
      byName("Hermosa Pink"),
      byName("Cerulian Blue"),
      colors,
    );

    expect(match).toEqual({
      partnerName: "Cerulian Blue",
      distance: 0,
      combinationId: 227,
    });
  });

  it("returns the combination that holds the partner", () => {
    expect(findColorMatch(pink, green, palette)?.combinationId).toBe(2);
  });

  it("takes the target's first combination holding the partner", () => {
    const target = { ...pink, combinations: [7, 4] };
    const partner = { ...blue, combinations: [4, 7] };

    const match = findColorMatch(target, partner, [target, partner]);

    expect(match?.combinationId).toBe(7);
  });
});
