import { describe, expect, it } from "vitest";
import { getActiveSection } from "@/features/navigation/active-section";

describe("getActiveSection", () => {
  it("returns wardrobe on the wardrobe page", () => {
    expect(getActiveSection("/wardrobe")).toBe("wardrobe");
  });

  it("returns wardrobe on a garment page", () => {
    expect(getActiveSection("/wardrobe/abc-123")).toBe("wardrobe");
  });

  it("returns add-garment on the analyze page", () => {
    expect(getActiveSection("/analyze")).toBe("add-garment");
  });

  it("returns null outside the two sections", () => {
    expect(getActiveSection("/")).toBeNull();
    expect(getActiveSection("/sign-in")).toBeNull();
  });

  it("does not match a path that only shares the prefix", () => {
    expect(getActiveSection("/wardrobe-archive")).toBeNull();
  });
});
