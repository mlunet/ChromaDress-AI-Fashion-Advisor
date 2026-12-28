import { describe, expect, it } from "vitest";
import { getSwipeDirection, getSwipeTarget } from "@/features/navigation/swipe";

describe("getSwipeDirection", () => {
  it("reads horizontal swipes", () => {
    expect(getSwipeDirection(-120, 10)).toBe("left");
    expect(getSwipeDirection(120, -10)).toBe("right");
  });

  it("reads a swipe down", () => {
    expect(getSwipeDirection(5, 90)).toBe("down");
  });

  it("ignores short movements", () => {
    expect(getSwipeDirection(40, 0)).toBeNull();
    expect(getSwipeDirection(0, 40)).toBeNull();
  });

  it("ignores diagonal movements", () => {
    expect(getSwipeDirection(100, 90)).toBeNull();
  });

  it("ignores a swipe up", () => {
    expect(getSwipeDirection(0, -200)).toBeNull();
  });
});

describe("getSwipeTarget", () => {
  it("moves between the two sections", () => {
    expect(getSwipeTarget("/wardrobe", "left")).toBe("/analyze");
    expect(getSwipeTarget("/analyze", "right")).toBe("/wardrobe");
  });

  it("stops at the ends", () => {
    expect(getSwipeTarget("/wardrobe", "right")).toBeNull();
    expect(getSwipeTarget("/analyze", "left")).toBeNull();
  });

  it("does nothing on a garment screen", () => {
    expect(getSwipeTarget("/wardrobe/123", "left")).toBeNull();
  });
});
