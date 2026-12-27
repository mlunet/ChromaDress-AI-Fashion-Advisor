import { z } from "zod";
import { itemCategoryEnum } from "@/lib/db/schema";

const newItemSchema = z.object({
  image: z.file().max(900_000).mime(["image/jpeg"]),
  detectedHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  category: z.enum(itemCategoryEnum.enumValues),
});

export function parseNewItem(formData: FormData) {
  return newItemSchema.safeParse(Object.fromEntries(formData));
}
