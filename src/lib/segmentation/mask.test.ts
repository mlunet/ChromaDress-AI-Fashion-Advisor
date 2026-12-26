import { describe, expect, it } from "vitest";
import { applyMask } from "@/lib/segmentation/mask";

const pixels = new Uint8ClampedArray(Array(4).fill([80, 80, 80, 255]).flat());

const alphas = (data: Uint8ClampedArray) => data.filter((_, i) => i % 4 === 3);

describe("applyMask", () => {
  it("keeps the subject and hides the background", () => {
    const mask = new Float32Array([0, 1, 0, 1]);

    expect([...alphas(applyMask(pixels, mask))]).toEqual([0, 255, 0, 255]);
  });

  it("rescales the mask between its min and max", () => {
    const mask = new Float32Array([-2, 6, 1, 3]);

    expect([...alphas(applyMask(pixels, mask))]).toEqual([0, 255, 0, 255]);
  });

  it("leaves RGB values and the original array untouched", () => {
    const result = applyMask(pixels, new Float32Array([0, 1, 0, 1]));

    expect([...result.slice(0, 3)]).toEqual([80, 80, 80]);
    expect(pixels[3]).toBe(255);
  });

  it("hides everything when the mask is flat", () => {
    const mask = new Float32Array([0.7, 0.7, 0.7, 0.7]);

    expect([...alphas(applyMask(pixels, mask))]).toEqual([0, 0, 0, 0]);
  });
});
