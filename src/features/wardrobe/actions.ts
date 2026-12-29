"use server";

import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { RedirectType, redirect } from "next/navigation";
import { z } from "zod";
import { parseItemUpdate } from "@/features/wardrobe/item-update";
import { parseNewItem } from "@/features/wardrobe/new-items";
import { getItem } from "@/features/wardrobe/queries";
import { requireUser } from "@/lib/auth/require-user";
import { db } from "@/lib/db";
import { itemColors, items } from "@/lib/db/schema";
import { deleteImage, uploadImage } from "@/lib/storage";
import { buildImageKey } from "@/lib/storage/image-key";

export async function saveItem(formData: FormData) {
  const user = await requireUser();
  const parsed = parseNewItem(formData);

  if (!parsed.success) {
    return { success: false, error: "Invalid input" } as const;
  }

  const { image, detectedHex, colorName, category, name } = parsed.data;

  const id = randomUUID();
  const key = buildImageKey(user.id, id);

  const bytes = new Uint8Array(await image.arrayBuffer());

  try {
    await uploadImage(key, bytes, image.type);

    await db.transaction(async (tx) => {
      await tx.insert(items).values({
        id,
        userId: user.id,
        category,
        imageKey: key,
        name,
      });

      await tx.insert(itemColors).values({
        itemId: id,
        position: 0,
        detectedHex,
        colorName,
      });
    });
  } catch (error) {
    console.error("Failed to save item", error);

    try {
      await deleteImage(key);
    } catch (cleanupError) {
      console.error("Failed to delete orphan image", cleanupError);
    }

    return {
      success: false,
      error: "Unable to save item",
    } as const;
  }

  revalidatePath("/wardrobe");
  return { success: true, id } as const;
}

export async function deleteItem(itemId: string) {
  const user = await requireUser();
  const parsed = z.uuid().safeParse(itemId);

  if (!parsed.success) {
    return { success: false, error: "Invalid item ID" };
  }

  const item = await getItem(itemId);

  if (!item) {
    return { success: false, error: "Item not found" };
  }

  try {
    await db
      .delete(items)
      .where(and(eq(items.id, itemId), eq(items.userId, user.id)));
  } catch (error) {
    console.error("Failed to delete item", error);
    return { success: false, error: "Unable to delete item" };
  }

  try {
    await deleteImage(item.imageKey);
  } catch (error) {
    console.error("Failed to delete orphan image", error);
  }

  revalidatePath("/wardrobe");
  redirect("/wardrobe", RedirectType.replace);
}

export async function updateItem(itemId: string, formData: FormData) {
  const user = await requireUser();

  const parsedId = z.uuid().safeParse(itemId);
  const parsedForm = parseItemUpdate(formData);

  if (!parsedId.success) {
    return { success: false, error: "Invalid item ID" } as const;
  }

  if (!parsedForm.success) {
    return { success: false, error: "Invalid input" } as const;
  }

  const item = await getItem(itemId);

  if (!item) {
    return { success: false, error: "Item not found" } as const;
  }

  const { name, category, colorName } = parsedForm.data;

  try {
    await db.transaction(async (tx) => {
      await tx
        .update(items)
        .set({
          name,
          category,
        })
        .where(and(eq(items.id, itemId), eq(items.userId, user.id)));

      await tx
        .update(itemColors)
        .set({
          colorName,
        })
        .where(and(eq(itemColors.itemId, itemId), eq(itemColors.position, 0)));
    });
  } catch (error) {
    console.error("Failed to update item", error);

    return {
      success: false,
      error: "Unable to save changes. Please try again.",
    } as const;
  }

  revalidatePath("/wardrobe");
  revalidatePath(`/wardrobe/${itemId}`);

  return { success: true } as const;
}
