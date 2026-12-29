import { newItemSchema } from "@/features/wardrobe/new-items";

const updateItemSchema = newItemSchema.pick({
  colorName: true,
  category: true,
  name: true,
});

export function parseItemUpdate(formData: FormData) {
  return updateItemSchema.safeParse(Object.fromEntries(formData));
}
