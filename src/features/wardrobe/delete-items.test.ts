import type { SQL } from "drizzle-orm";
import { PgDialect } from "drizzle-orm/pg-core";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { deleteItems } from "@/features/wardrobe/actions";

const mocks = vi.hoisted(() => ({
  deleteWhere: vi.fn(),
  returning: vi.fn(),
  deleteImage: vi.fn(),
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
vi.mock("@/features/wardrobe/queries", () => ({ getItem: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));

const FIRST_ID = "3f2b8a52-6c1e-4c5e-9a0e-2d9a7b1c4e11";
const SECOND_ID = "8c1d4f6a-2b3e-4a7c-8d9e-1f2a3b4c5d6e";

describe("deleteItems", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.deleteWhere.mockReturnValue({ returning: mocks.returning });
    mocks.returning.mockResolvedValue([
      { imageKey: "user-1/a.jpg" },
      { imageKey: "user-1/b.jpg" },
    ]);
  });

  it("deletes the selected garments and their images", async () => {
    await expect(deleteItems([FIRST_ID, SECOND_ID])).resolves.toEqual({
      success: true,
    });

    expect(mocks.deleteImage).toHaveBeenCalledWith("user-1/a.jpg");
    expect(mocks.deleteImage).toHaveBeenCalledWith("user-1/b.jpg");
  });

  it("filters by the signed-in user", async () => {
    await deleteItems([FIRST_ID]);

    const condition: SQL = mocks.deleteWhere.mock.calls[0][0];
    const { params } = new PgDialect().sqlToQuery(condition);

    expect(params).toEqual([FIRST_ID, "user-1"]);
  });

  it("rejects an empty selection or an invalid ID", async () => {
    await expect(deleteItems([])).resolves.toMatchObject({ success: false });
    await expect(deleteItems([FIRST_ID, "nope"])).resolves.toMatchObject({
      success: false,
    });

    expect(mocks.deleteWhere).not.toHaveBeenCalled();
  });

  it("keeps the images when the database fails", async () => {
    mocks.returning.mockRejectedValue(new Error("db down"));

    await expect(deleteItems([FIRST_ID])).resolves.toMatchObject({
      success: false,
    });
    expect(mocks.deleteImage).not.toHaveBeenCalled();
  });

  it("succeeds even if an image cannot be removed", async () => {
    mocks.deleteImage.mockRejectedValueOnce(new Error("R2 down"));

    await expect(deleteItems([FIRST_ID, SECOND_ID])).resolves.toEqual({
      success: true,
    });
    expect(mocks.deleteImage).toHaveBeenCalledTimes(2);
  });
});
