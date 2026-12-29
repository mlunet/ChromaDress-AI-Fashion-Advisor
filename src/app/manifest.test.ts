import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import manifest from "./manifest";

// Width and height are stored at fixed positions in the PNG header.
function pngSize(path: string) {
  const file = readFileSync(`public${path}`);
  return `${file.readUInt32BE(16)}x${file.readUInt32BE(20)}`;
}

describe("manifest", () => {
  const { display, start_url, icons = [] } = manifest();

  it("opens the wardrobe without the browser bars", () => {
    expect(display).toBe("standalone");
    expect(start_url).toBe("/wardrobe");
  });

  it("declares the icon sizes Chrome needs to install", () => {
    const sizes = icons.map((icon) => icon.sizes);
    expect(sizes).toContain("192x192");
    expect(sizes).toContain("512x512");
    expect(icons.some((icon) => icon.purpose === "maskable")).toBe(true);
  });

  it("points to files with the declared size", () => {
    for (const icon of icons) {
      expect(pngSize(icon.src)).toBe(icon.sizes);
    }
  });
});
