import {
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export const itemCategoryEnum = pgEnum("item_category", [
  "top",
  "bottom",
  "dress",
  "outerwear",
  "shoes",
]);

export const items = pgTable(
  "items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id").notNull(),
    imageKey: text("image_key").notNull(),
    category: itemCategoryEnum("category").notNull(),
    createdAt: timestamp("created_at", {
      withTimezone: true,
    })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("items_user_id_idx").on(table.userId)],
);

export const itemColors = pgTable(
  "item_colors",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id, {
        onDelete: "cascade",
      }),
    position: integer("position").notNull(),
    detectedHex: text("detected_hex").notNull(),
    wadaName: text("wada_name").notNull(),
  },
  (table) => [
    unique("item_colors_item_id_position_unique").on(
      table.itemId,
      table.position,
    ),
  ],
);
