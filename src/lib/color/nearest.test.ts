import { describe, expect, it } from "vitest";
import { findNearestColor } from "@/lib/color/nearest";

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
