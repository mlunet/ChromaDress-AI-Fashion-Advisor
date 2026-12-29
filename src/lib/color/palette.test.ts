import { differenceCiede2000 } from "culori";
import { describe, expect, it } from "vitest";
import wada from "@/lib/color/colors.json";
import extra from "@/lib/color/extra-colors.json";
import { findColorMatch, MATCH_TOLERANCE } from "@/lib/color/match";
import { COLORS, EXTRA_COLORS } from "@/lib/color/palette";

const difference = differenceCiede2000();

describe("garment colors", () => {
  it("never repeats a name", () => {
    const names = COLORS.map((color) => color.name);

    expect(new Set(names).size).toBe(names.length);
  });

  it("uses valid hex values and a known color family", () => {
    for (const color of extra) {
      expect(color.hex).toMatch(/^#[0-9a-f]{6}$/);
      expect([0, 1, 2, 3, 4, 5]).toContain(color.swatch);
    }
  });

  it("adds only colors that Wada does not already have", () => {
    for (const color of EXTRA_COLORS) {
      const closest = Math.min(
        ...wada.map((other) => difference(color.hex, other.hex)),
      );

      expect(closest, color.name).toBeGreaterThan(MATCH_TOLERANCE);
    }
  });

  it("never pairs an added color through a Wada combination", () => {
    for (const added of EXTRA_COLORS) {
      for (const other of COLORS) {
        expect(findColorMatch(other, added, COLORS)).toBeNull();
        expect(findColorMatch(added, other, COLORS)).toBeNull();
      }
    }
  });
});
