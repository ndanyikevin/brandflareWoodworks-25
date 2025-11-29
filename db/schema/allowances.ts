// db/schema/allowances.ts
import { pgTable, serial, text, numeric, boolean, timestamp } from "drizzle-orm/pg-core";

export const allowances = pgTable("allowances", {
  id: serial("id").primaryKey(),
  employee_id: serial("employee_id").notNull(),
  type: text("type").notNull(),
  amount: numeric("amount").notNull(),
  is_percentage: boolean("is_percentage").notNull().default(false),
  created_at: timestamp("created_at").defaultNow().notNull(),
  updated_at: timestamp("updated_at").defaultNow().notNull(),
});
