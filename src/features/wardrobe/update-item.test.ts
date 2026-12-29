import { beforeEach, describe, expect, it, vi } from "vitest";
import { updateItem } from "@/features/wardrobe/actions";
import { itemColors, items } from "@/lib/db/schema";

const ITEM_ID = "3f0c2a1e-8d4b-4c6a-9f2e-1b7d5a9c4e10";

const mocks = vi.hoisted(() => ({
  getItem: vi.fn(),
  set: vi.fn(),
  where: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/lib/auth/require-user", () => ({
  requireUser: async () => ({ id: "user-1" }),
}));
vi.mock("@/lib/storage", () => ({
  uploadImage: vi.fn(),
  deleteImage: vi.fn(),
}));
vi.mock("@/lib/db", () => {
  const tx = {
    update: (table: unknown) => ({
      set: (values: unknown) => {
        mocks.set(table, values);
        return { where: mocks.where };
      },
    }),
  };
  return {
    db: { transaction: (run: (t: typeof tx) => unknown) => run(tx) },
  };
});
vi.mock("@/features/wardrobe/queries", () => ({ getItem: mocks.getItem }));
vi.mock("next/cache", () => ({ revalidatePath: mocks.revalidatePath }));

function buildForm(category = "bottom") {
  const form = new FormData();
  form.set("name", "Work trousers");
  form.set("colorName", "Hermosa Pink");
  form.set("category", category);
  return form;
}

describe("updateItem", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getItem.mockResolvedValue({ id: ITEM_ID });
  });

  it("updates the item and its main color", async () => {
    const result = await updateItem(ITEM_ID, buildForm());

    expect(result).toEqual({ success: true });
    expect(mocks.set).toHaveBeenCalledTimes(2);
    expect(mocks.set).toHaveBeenCalledWith(items, {
      name: "Work trousers",
      category: "bottom",
    });
    expect(mocks.set).toHaveBeenCalledWith(itemColors, {
      colorName: "Hermosa Pink",
    });
  });

  it("refreshes the wardrobe and the garment screen", async () => {
    await updateItem(ITEM_ID, buildForm());

    expect(mocks.revalidatePath).toHaveBeenCalledWith("/wardrobe");
    expect(mocks.revalidatePath).toHaveBeenCalledWith(`/wardrobe/${ITEM_ID}`);
  });

  it.each([
    ["an invalid id", "abc", "bottom"],
    ["invalid fields", ITEM_ID, "hat"],
  ])("rejects %s", async (_, itemId, category) => {
    const result = await updateItem(itemId, buildForm(category));

    expect(result.success).toBe(false);
    expect(mocks.set).not.toHaveBeenCalled();
  });

  it("does not update an item the user does not own", async () => {
    mocks.getItem.mockResolvedValue(undefined);

    const result = await updateItem(ITEM_ID, buildForm());

    expect(result.success).toBe(false);
    expect(mocks.set).not.toHaveBeenCalled();
  });

  it("reports a database failure", async () => {
    mocks.where.mockRejectedValue(new Error("db down"));

    const result = await updateItem(ITEM_ID, buildForm());

    expect(result.success).toBe(false);
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
