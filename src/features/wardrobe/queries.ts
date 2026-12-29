import "server-only";

import { and, desc, eq } from "drizzle-orm";
import { getAlsoWorks, getSuggestions } from "@/features/wardrobe/suggestions";
import { requireUser } from "@/lib/auth/require-user";
import colors from "@/lib/color/colors.json";
import { db } from "@/lib/db";
import { items } from "@/lib/db/schema";

export async function getItems() {
  const user = await requireUser();

  return db.query.items.findMany({
    where: eq(items.userId, user.id),
    with: {
      colors: true,
    },
    orderBy: [desc(items.createdAt)],
  });
}

export async function getItem(itemId: string) {
  const user = await requireUser();

  return db.query.items.findFirst({
    where: and(eq(items.id, itemId), eq(items.userId, user.id)),
    with: {
      colors: true,
    },
  });
}

export async function getItemWithSuggestions(itemId: string) {
  const wardrobe = await getItems();
  const item = wardrobe.find((candidate) => candidate.id === itemId);

  if (!item) {
    return null;
  }

  const suggestions = getSuggestions(item, wardrobe, colors);

  const alsoWorks = getAlsoWorks(item, wardrobe, colors, suggestions);

  return {
    item,
    suggestions,
    alsoWorks,
  };
}
