import "server-only";

import { and, desc, eq } from "drizzle-orm";
import { requireUser } from "@/lib/auth/require-user";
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
