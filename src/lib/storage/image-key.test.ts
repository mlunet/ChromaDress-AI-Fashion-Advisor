import { describe, expect, it } from "vitest";
import { buildImageKey } from "@/lib/storage/image-key";

describe("buildImageKey", () => {
  it("groups images by user", () => {
    expect(buildImageKey("user-1", "item-1")).toBe("user-1/item-1.jpg");
  });
});
