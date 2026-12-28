import { wcagContrast } from "culori";
import { describe, expect, it } from "vitest";
import colors from "@/lib/color/colors.json";
import { textColorOn } from "@/lib/color/contrast";

describe("textColorOn", () => {
  it("returns white on a dark color", () => {
    expect(textColorOn("#12354e")).toBe("#ffffff");
  });

  it("returns black on a light color", () => {
    expect(textColorOn("#c2ae93")).toBe("#000000");
  });

  it("picks black on a mid tone when black contrasts more", () => {
    expect(textColorOn("#819238")).toBe("#000000");
  });

  it("reaches 4.5:1 on every Wada color", () => {
    for (const color of colors) {
      const ratio = wcagContrast(color.hex, textColorOn(color.hex));
      expect(ratio, color.name).toBeGreaterThanOrEqual(4.5);
    }
  });
});
