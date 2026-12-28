import { beforeEach, describe, expect, it, vi } from "vitest";
import { deleteItem } from "@/features/wardrobe/actions";

const mocks = vi.hoisted(() => ({
  getItem: vi.fn(),
  deleteWhere: vi.fn(),
  deleteImage: vi.fn(),
  redirect: vi.fn(),
}));

vi.mock("@/lib/auth/require-user", () => ({
  requireUser: async () => ({ id: "user-1" }),
}));
vi.mock("@/lib/storage", () => ({
  uploadImage: vi.fn(),
  deleteImage: mocks.deleteImage,
}));
vi.mock("@/lib/db", () => ({
  db: { delete: () => ({ where: mocks.deleteWhere }) },
}));
vi.mock("@/features/wardrobe/queries", () => ({ getItem: mocks.getItem }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({
  redirect: mocks.redirect,
  RedirectType: { replace: "replace" },
}));

const ITEM_ID = "3f2b8a52-6c1e-4c5e-9a0e-2d9a7b1c4e11";

describe("deleteItem", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.getItem.mockResolvedValue({ imageKey: "user-1/a.jpg" });
  });

  it("deletes the image and goes back to the wardrobe", async () => {
    await deleteItem(ITEM_ID);

    expect(mocks.deleteImage).toHaveBeenCalledWith("user-1/a.jpg");
    expect(mocks.redirect).toHaveBeenCalledWith("/wardrobe", "replace");
  });

  it("stays on the page when the database fails", async () => {
    mocks.deleteWhere.mockRejectedValue(new Error("db down"));

    await expect(deleteItem(ITEM_ID)).resolves.toMatchObject({
      success: false,
    });
    expect(mocks.redirect).not.toHaveBeenCalled();
    expect(mocks.deleteImage).not.toHaveBeenCalled();
  });
});
