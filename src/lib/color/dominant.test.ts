import { describe, expect, it } from "vitest";
import { getDominantColor } from "@/lib/color/dominant";
import { findNearestColor } from "@/lib/color/nearest";

type Rgba = [number, number, number, number];
const repeat = (pixel: Rgba, times: number): Rgba[] => Array(times).fill(pixel);
const toPixels = (...groups: Rgba[][]) => new Uint8ClampedArray(groups.flat(2));

const red: Rgba = [255, 0, 0, 255];
const grey: Rgba = [120, 120, 120, 255];
const transparent: Rgba = [0, 255, 0, 0];

describe("getDominantColor", () => {
  it("sceglie il cluster più numeroso, non il più saturo", () => {
    const pixels = toPixels(repeat(red, 3), repeat(grey, 7));
    expect(getDominantColor(pixels)).toBe("#787878");
  });

  it("ignora i pixel trasparenti", () => {
    const pixels = toPixels(repeat(transparent, 10), repeat(red, 2));
    expect(getDominantColor(pixels)).toBe("#ff0000");
  });

  it("raggruppa le sfumature simili", () => {
    const pixels = toPixels(
      repeat([0, 0, 200, 255], 3),
      repeat([0, 0, 210, 255], 3),
      repeat([0, 0, 220, 255], 3),
      repeat(red, 4),
    );
    const palette = [
      { name: "red", hex: "#ff0000" },
      { name: "blue", hex: "#0000d2" },
    ];
    const result = getDominantColor(pixels, 2);
    expect(findNearestColor(result, palette).name).toBe("blue");
  });

  it("lancia un errore se non ci sono pixel opachi", () => {
    expect(() => getDominantColor(toPixels(repeat(transparent, 5)))).toThrow();
  });
});
