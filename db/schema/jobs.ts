// db/schema/jobs.ts
import { pgTable, text, timestamp, serial, numeric, boolean } from "drizzle-orm/pg-core";
import { employees } from "./employees";
import { sql } from "drizzle-orm";

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  employeeId: serial("employee_id").references(() => employees.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  payAmount: numeric("pay_amount").notNull(), // amount earned for this job when done
  isPaid: boolean("is_paid").default(false),  // updated once job is fully paid out
  completedAt: timestamp("completed_at"),     // null until job is done
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`).$onUpdate(() => sql`now()`)
});

export type Job = typeof jobs.$inferSelect;
export type NewJob = typeof jobs.$inferInsert;
