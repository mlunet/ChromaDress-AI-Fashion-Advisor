import { describe, expect, it } from "vitest";
import { toInputTensor } from "@/lib/segmentation/input";

// A red pixel and a green pixel
const pixels = new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255]);

describe("toInputTensor", () => {
  it("drops the alpha channel", () => {
    expect(toInputTensor(pixels)).toHaveLength(6);
  });

  it("groups values by channel and normalizes them", () => {
    const expected = [
      (1 - 0.485) / 0.229,
      (0 - 0.485) / 0.229, // red
      (0 - 0.456) / 0.224,
      (1 - 0.456) / 0.224, // green
      (0 - 0.406) / 0.225,
      (0 - 0.406) / 0.225, // blue
    ];
    const tensor = toInputTensor(pixels);

    expected.forEach((value, i) => {
      expect(tensor[i]).toBeCloseTo(value);
    });
  });

  it("scales by the brightest RGB value, ignoring alpha", () => {
    const gray = new Uint8ClampedArray([100, 100, 100, 255]);

    expect(toInputTensor(gray)[0]).toBeCloseTo((1 - 0.485) / 0.229);
  });

  it("does not produce NaN on a black image", () => {
    const black = new Uint8ClampedArray([0, 0, 0, 255]);

    expect(toInputTensor(black)[0]).toBeCloseTo((0 - 0.485) / 0.229);
  });
});
