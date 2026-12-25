import { describe, expect, it } from "vitest";
import colors from "@/lib/color/colors.json";
import { getPalettes } from "@/lib/color/combinations";
import { findNearestColor } from "@/lib/color/nearest";

describe("dizionario Wada", () => {
  it("parte da un hex e arriva alle palette", () => {
    const color = findNearestColor("#f9c1ce", colors);
    expect(color.name).toBe("Hermosa Pink");

    const palettes = getPalettes(color, colors);
    expect(palettes.map((p) => p.id)).toEqual([176, 227, 273]);
    for (const palette of palettes) {
      expect(palette.colors.length).toBeGreaterThan(1);
    }
  });
});
