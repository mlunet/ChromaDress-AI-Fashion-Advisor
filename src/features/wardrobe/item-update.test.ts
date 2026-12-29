import { describe, expect, it } from "vitest";
import { parseItemUpdate } from "@/features/wardrobe/item-update";

function buildForm(overrides: Record<string, string> = {}) {
  const form = new FormData();
  const fields = {
    name: "Work trousers",
    colorName: "Hermosa Pink",
    category: "bottom",
    ...overrides,
  };

  for (const [key, value] of Object.entries(fields)) form.set(key, value);

  return form;
}

describe("parseItemUpdate", () => {
  it("accepts name, color and category", () => {
    expect(parseItemUpdate(buildForm()).data).toEqual({
      name: "Work trousers",
      colorName: "Hermosa Pink",
      category: "bottom",
    });
  });

  it("removes the name when the field is empty", () => {
    expect(parseItemUpdate(buildForm({ name: "" })).data?.name).toBeNull();
  });

  it("drops the fields that cannot change", () => {
    const form = buildForm({ detectedHex: "#000000", userId: "user-2" });

    expect(parseItemUpdate(form).data).not.toHaveProperty("detectedHex");
    expect(parseItemUpdate(form).data).not.toHaveProperty("userId");
  });

  it.each([
    ["unknown category", { category: "hat" }],
    ["unknown Wada color", { colorName: "Not a color" }],
    ["name too long", { name: "x".repeat(41) }],
  ])("rejects %s", (_, overrides) => {
    expect(parseItemUpdate(buildForm(overrides)).success).toBe(false);
  });
});
