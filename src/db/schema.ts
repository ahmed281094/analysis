import { pgTable, serial, text, timestamp, integer, jsonb } from "drizzle-orm/pg-core";


export const websites = pgTable("websites", {
  id: serial("id").primaryKey(),
  url: text("url").notNull(),
  name: text("name").notNull(),
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analyses = pgTable("analyses", {
  id: serial("id").primaryKey(),
  websiteId: integer("website_id").notNull().references(() => websites.id),
  type: text("type").notNull(),
  report: jsonb("report").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
