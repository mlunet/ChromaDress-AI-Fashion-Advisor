import type { Category } from "@/features/wardrobe/suggestions";

const CATEGORY_ORDER: Category[] = [
  "top",
  "bottom",
  "dress",
  "outerwear",
  "shoes",
];

export function filterByCategory<T extends { category: Category }>(
  items: T[],
  category: Category | null,
): T[] {
  if (category === null) {
    return items;
  }

  return items.filter((item) => item.category === category);
}

export function getAvailableCategories(
  items: { category: Category }[],
): Category[] {
  return CATEGORY_ORDER.filter((category) =>
    items.some((item) => item.category === category),
  );
}
