import { describe, expect, it } from "vitest";
import { findNearestColor, findNearestColors } from "@/lib/color/nearest";

const palette = [
  { name: "red", hex: "#ff0000" },
  { name: "green", hex: "#00ff00" },
  { name: "blue", hex: "#0000ff" },
];

describe("findNearestColor", () => {
  it("restituisce il colore identico", () => {
    expect(findNearestColor("#00ff00", palette).name).toBe("green");
  });

  it("restituisce il colore più simile", () => {
    expect(findNearestColor("#e01010", palette).name).toBe("red");
  });

  it("lancia un errore se la palette è vuota", () => {
    expect(() => findNearestColor("#000000", [])).toThrow();
  });

  it("lancia un errore se l'hex non è valido", () => {
    expect(() => findNearestColor("ciao", palette)).toThrow();
  });
});

describe("findNearestColors", () => {
  const palette = [
    { name: "White", hex: "#ffffff" },
    { name: "Dark red", hex: "#990000" },
    { name: "Black", hex: "#000000" },
    { name: "Red", hex: "#ff0000" },
  ];

  it("returns the closest colors, nearest first", () => {
    const result = findNearestColors("#ee0000", palette, 2);

    expect(result.map((color) => color.name)).toEqual(["Red", "Dark red"]);
  });

  it("returns the whole palette when count is larger", () => {
    expect(findNearestColors("#ee0000", palette, 10)).toHaveLength(4);
  });

  it("does not reorder the original palette", () => {
    findNearestColors("#ee0000", palette, 2);

    expect(palette[0].name).toBe("White");
  });

  it("throws on an invalid color", () => {
    expect(() => findNearestColors("nope", palette, 2)).toThrow();
  });
});
