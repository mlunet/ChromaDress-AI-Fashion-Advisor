import { describe, expect, it } from "vitest";
import { fitWithin } from "@/lib/image/fit";

describe("fitWithin", () => {
  it("scales a landscape image by its width", () => {
    expect(fitWithin(4000, 3000, 512)).toEqual({ width: 512, height: 384 });
  });

  it("scales a portrait image by its height", () => {
    expect(fitWithin(3000, 4000, 512)).toEqual({ width: 384, height: 512 });
  });

  it("never enlarges a small image", () => {
    expect(fitWithin(300, 200, 512)).toEqual({ width: 300, height: 200 });
  });

  it("returns whole pixels", () => {
    expect(fitWithin(1000, 333, 512)).toEqual({ width: 512, height: 170 });
  });

  it("keeps at least one pixel per side", () => {
    expect(fitWithin(10000, 5, 512)).toEqual({ width: 512, height: 1 });
  });
});
