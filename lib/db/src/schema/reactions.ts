import { pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** One row per smiley that one browser put on one blog post. */
export const postReactionsTable = pgTable("post_reactions", {
  postSlug: text("post_slug").notNull(),
  smileyId: text("smiley_id").notNull(),
  visitorId: uuid("visitor_id").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => [primaryKey({
  name: "post_reactions_pk",
  columns: [table.postSlug, table.smileyId, table.visitorId],
})]);

export type PostReaction = typeof postReactionsTable.$inferSelect;
