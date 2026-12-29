import { describe, expect, it } from "vitest";
import {
  buildEditView,
  type EditableItem,
} from "@/features/wardrobe/edit-view";

const palette = [
  { name: "pink", hex: "#ffc0cb" },
  { name: "blue", hex: "#0000ff" },
];

const jeans: EditableItem = {
  id: "a",
  name: "Jeans",
  category: "bottom",
  colors: [
    { position: 1, colorName: "pink", detectedHex: "#fec1cc" },
    { position: 0, colorName: "blue", detectedHex: "#0102fe" },
  ],
};

describe("buildEditView", () => {
  it("starts the form from the saved values", () => {
    expect(buildEditView(jeans, palette)).toEqual({
      id: "a",
      name: "Jeans",
      category: "bottom",
      detectedHex: "#0102fe",
      color: { name: "blue", hex: "#0000ff" },
    });
  });

  it("uses an empty name when there is none", () => {
    expect(buildEditView({ ...jeans, name: null }, palette)?.name).toBe("");
  });

  it("returns null without a main color", () => {
    expect(buildEditView({ ...jeans, colors: [] }, palette)).toBeNull();
  });

  it("returns null when the color is not in the dictionary", () => {
    expect(buildEditView(jeans, [palette[0]])).toBeNull();
  });
});
