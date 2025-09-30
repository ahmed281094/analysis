import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";

export const websites = pgTable("websites", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  url: varchar("url", { length: 500 }).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
 
});
