import { describe, expect, it } from "vitest";
import {
  addSelected,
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

describe("addSelected", () => {
  it("starts a selection with the garment", () => {
    expect(addSelected(null, "a")).toEqual(["a"]);
  });

  it("adds to the selection without ever removing", () => {
    expect(addSelected(["a"], "b")).toEqual(["a", "b"]);
    expect(addSelected(["a", "b"], "a")).toEqual(["a", "b"]);
  });
});

describe("getSelectedItems", () => {
  it("returns only the selected garments that still exist", () => {
    const items = [{ id: "a" }, { id: "b" }];

    expect(getSelectedItems(items, ["b", "gone"])).toEqual([{ id: "b" }]);
  });
});
