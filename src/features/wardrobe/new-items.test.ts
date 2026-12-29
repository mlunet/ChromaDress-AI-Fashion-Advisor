import { describe, expect, it } from "vitest";
import { parseNewItem } from "@/features/wardrobe/new-items";

function buildForm(overrides: Record<string, string | File> = {}) {
  const form = new FormData();
  const fields = {
    image: new File(["x"], "item.jpg", { type: "image/jpeg" }),
    detectedHex: "#a1b2c3",
    colorName: "Hermosa Pink",
    category: "top",
    ...overrides,
  };

  for (const [key, value] of Object.entries(fields)) form.set(key, value);

  return form;
}

describe("parseNewItem", () => {
  it("accepts a valid item", () => {
    const result = parseNewItem(buildForm());

    expect(result.success).toBe(true);
    expect(result.data?.category).toBe("top");
  });

  it.each([
    ["unknown category", { category: "hat" }],
    ["invalid color", { detectedHex: "red" }],
    ["unknown Wada color", { colorName: "Not a color" }],
    [
      "wrong file type",
      { image: new File(["x"], "a.png", { type: "image/png" }) },
    ],
    [
      "file too large",
      {
        image: new File(["x".repeat(900_001)], "a.jpg", { type: "image/jpeg" }),
      },
    ],
    ["missing file", { image: "" }],
    ["name too long", { name: "x".repeat(41) }],
  ])("rejects %s", (_, overrides) => {
    expect(parseNewItem(buildForm(overrides)).success).toBe(false);
  });

  it.each([
    ["trims the name", "  Work trousers  ", "Work trousers"],
    ["turns an empty name into null", "", null],
    ["turns a blank name into null", "   ", null],
    ["accepts 40 characters", "x".repeat(40), "x".repeat(40)],
  ])("%s", (_, name, expected) => {
    const result = parseNewItem(buildForm({ name }));

    expect(result.success).toBe(true);
    expect(result.data?.name).toBe(expected);
  });

  it("sets a missing name to null", () => {
    expect(parseNewItem(buildForm()).data?.name).toBeNull();
  });
});
