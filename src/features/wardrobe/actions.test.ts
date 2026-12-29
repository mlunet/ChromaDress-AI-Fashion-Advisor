import { beforeEach, describe, expect, it, vi } from "vitest";
import { saveItem } from "@/features/wardrobe/actions";

const mocks = vi.hoisted(() => ({
  uploadImage: vi.fn(),
  deleteImage: vi.fn(),
  values: vi.fn(),
}));

vi.mock("@/lib/auth/require-user", () => ({
  requireUser: async () => ({ id: "user-1" }),
}));
vi.mock("@/lib/storage", () => ({
  uploadImage: mocks.uploadImage,
  deleteImage: mocks.deleteImage,
}));
vi.mock("@/lib/db", () => {
  const tx = { insert: () => ({ values: mocks.values }) };
  return {
    db: { transaction: (run: (t: typeof tx) => unknown) => run(tx) },
  };
});
vi.mock("@/features/wardrobe/queries", () => ({ getItem: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

function buildForm(category = "top") {
  const form = new FormData();
  form.set("image", new File(["x"], "item.jpg", { type: "image/jpeg" }));
  form.set("detectedHex", "#a1b2c3");
  form.set("colorName", "Hermosa Pink");
  form.set("category", category);
  return form;
}

describe("saveItem", () => {
  beforeEach(() => vi.resetAllMocks());

  it("uploads the image and stores the item with its color", async () => {
    const result = await saveItem(buildForm());

    const [key] = mocks.uploadImage.mock.calls[0];
    const [item] = mocks.values.mock.calls[0];
    const [color] = mocks.values.mock.calls[1];

    expect(result).toEqual({ success: true, id: item.id });

    expect(key).toBe(`user-1/${item.id}.jpg`);
    expect(item).toMatchObject({
      userId: "user-1",
      category: "top",
      imageKey: key,
    });
    expect(color).toMatchObject({
      itemId: item.id,
      position: 0,
      detectedHex: "#a1b2c3",
      colorName: "Hermosa Pink",
    });
  });

  it("does not upload invalid input", async () => {
    await expect(saveItem(buildForm("hat"))).resolves.toMatchObject({
      success: false,
    });
    expect(mocks.uploadImage).not.toHaveBeenCalled();
  });

  it("removes the image when the database fails", async () => {
    mocks.values.mockRejectedValue(new Error("db down"));

    await expect(saveItem(buildForm())).resolves.toMatchObject({
      success: false,
    });
    expect(mocks.deleteImage).toHaveBeenCalledWith(
      mocks.uploadImage.mock.calls[0][0],
    );
  });

  it("stores the trimmed name", async () => {
    const form = buildForm();
    form.set("name", "  Work shirt ");

    await saveItem(form);

    expect(mocks.values.mock.calls[0][0]).toMatchObject({ name: "Work shirt" });
  });
});
