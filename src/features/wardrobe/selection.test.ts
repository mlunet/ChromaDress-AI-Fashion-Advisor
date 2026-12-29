import { describe, expect, it } from "vitest";
import {
  getSelectedItems,
  toggleSelected,
} from "@/features/wardrobe/selection";

describe("toggleSelected", () => {
  it("adds a garment that is not selected", () => {
    expect(toggleSelected(["a"], "b")).toEqual(["a", "b"]);
  });

  it("removes a selected garment", () => {
    expect(toggleSelected(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("getSelectedItems", () => {
  it("returns only the selected garments that still exist", () => {
    const items = [{ id: "a" }, { id: "b" }];

    expect(getSelectedItems(items, ["b", "gone"])).toEqual([{ id: "b" }]);
  });
});
