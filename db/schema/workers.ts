import { pgTable, serial, text, integer, varchar, timestamp } from "drizzle-orm/pg-core";

export const workers = pgTable("workers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: varchar("phone", { length: 10 }).notNull(), // 0712345678
  salary: integer("salary").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export type Worker = typeof workers.$inferSelect