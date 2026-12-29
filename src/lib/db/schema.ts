import { relations } from "drizzle-orm";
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
    name: text("name"),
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
    colorName: text("color_name").notNull(),
  },
  (table) => [
    unique("item_colors_item_id_position_unique").on(
      table.itemId,
      table.position,
    ),
  ],
);

export const itemsRelations = relations(items, ({ many }) => ({
  colors: many(itemColors),
}));

export const itemColorsRelations = relations(itemColors, ({ one }) => ({
  item: one(items, {
    fields: [itemColors.itemId],
    references: [items.id],
  }),
}));
