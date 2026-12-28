import { describe, expect, it } from "vitest";
import {
  filterByCategory,
  getAvailableCategories,
} from "@/features/wardrobe/filter";
import type { Category } from "@/features/wardrobe/suggestions";

const item = (id: string, category: Category) => ({ id, category });

const wardrobe = [
  item("1", "shoes"),
  item("2", "top"),
  item("3", "bottom"),
  item("4", "top"),
];

describe("filterByCategory", () => {
  it("returns every item when no category is selected", () => {
    expect(filterByCategory(wardrobe, null)).toEqual(wardrobe);
  });

  it("keeps only the selected category, in the same order", () => {
    const ids = filterByCategory(wardrobe, "top").map((found) => found.id);
    expect(ids).toEqual(["2", "4"]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(filterByCategory(wardrobe, "dress")).toEqual([]);
  });
});

describe("getAvailableCategories", () => {
  it("lists each category once, in a fixed order", () => {
    expect(getAvailableCategories(wardrobe)).toEqual([
      "top",
      "bottom",
      "shoes",
    ]);
  });

  it("is empty for an empty wardrobe", () => {
    expect(getAvailableCategories([])).toEqual([]);
  });
});
