import { describe, expect, it } from "vitest";
import { analyzePixels } from "@/features/analysis/analyze-pixels";

// Builds an RGBA buffer filled with a single color
const solid = (rgba: number[], count = 10) =>
  new Uint8ClampedArray(Array(count).fill(rgba).flat());

const hermosaPink = [249, 193, 206, 255];

describe("analyzePixels", () => {
  it("returns the dominant color and the matching Wada color", () => {
    const result = analyzePixels(solid(hermosaPink));

    expect(result.dominantHex).toBe("#f9c1ce");
    expect(result.color.name).toBe("Hermosa Pink");
  });

  it("returns one palette for each combination of the Wada color", () => {
    const { color, palettes } = analyzePixels(solid(hermosaPink));

    expect(palettes.map((p) => p.id)).toEqual(color.combinations);
    for (const palette of palettes) {
      expect(palette.colors).toContainEqual(color);
    }
  });

  it("throws when the image is fully transparent", () => {
    expect(() => analyzePixels(solid([0, 0, 0, 0]))).toThrow();
  });
});
