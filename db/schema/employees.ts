// db/schema/employees.ts
import { pgTable, text, numeric, timestamp, serial } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone"),
  basicSalary: numeric("basic_salary").notNull().default("0"),
  department: text("department"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at")
    .default(sql`now()`)
    .$onUpdate(() => sql`now()`)
});

// ✅ Export TS types
export type Employee = typeof employees.$inferSelect;
export type NewEmployee = typeof employees.$inferInsert;
