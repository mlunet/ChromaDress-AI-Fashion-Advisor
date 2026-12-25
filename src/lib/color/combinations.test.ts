import { describe, expect, it } from "vitest";
import { getPalettes } from "@/lib/color/combinations";

const pink = { name: "pink", hex: "#f9c1ce", combinations: [1, 2] };
const blue = { name: "blue", hex: "#0000ff", combinations: [1] };
const green = { name: "green", hex: "#00ff00", combinations: [2, 3] };
const palette = [pink, blue, green];

describe("getPalettes", () => {
  it("restituisce una palette per ogni combinazione del colore", () => {
    expect(getPalettes(pink, palette)).toEqual([
      { id: 1, colors: [pink, blue] },
      { id: 2, colors: [pink, green] },
    ]);
  });

  it("restituisce un array vuoto se il colore non ha combinazioni", () => {
    const grey = { name: "grey", hex: "#888888", combinations: [] };
    expect(getPalettes(grey, palette)).toEqual([]);
  });
});
