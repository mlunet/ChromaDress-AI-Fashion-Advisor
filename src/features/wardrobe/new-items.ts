import { z } from "zod";
import { COLORS } from "@/lib/color/palette";
import { itemCategoryEnum } from "@/lib/db/schema";

const colorNames = COLORS.map((color) => color.name);

export const newItemSchema = z.object({
  image: z.file().max(900_000).mime(["image/jpeg"]),
  detectedHex: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  colorName: z.enum(colorNames),
  category: z.enum(itemCategoryEnum.enumValues),
  name: z
    .string()
    .trim()
    .max(40)
    .transform((value) => (value === "" ? null : value))
    .default(null),
});

export function parseNewItem(formData: FormData) {
  return newItemSchema.safeParse(Object.fromEntries(formData));
}
