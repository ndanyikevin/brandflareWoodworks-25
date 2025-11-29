// db/schema/job-deductions.ts
import { pgTable, text, serial, numeric, timestamp } from "drizzle-orm/pg-core";
import { jobs } from "./jobs";
import { sql } from "drizzle-orm";

export const jobDeductions = pgTable("job_deductions", {
  id: serial("id").primaryKey(),
  jobId: serial("job_id").references(() => jobs.id).notNull(),
  deduction: text("deduction").notNull(), // e.g "Damage cost", "Tax withhold"
  amount: numeric("amount").notNull().default("0"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`).$onUpdate(() => sql`now()`)
});

export type JobDeduction = typeof jobDeductions.$inferSelect;
export type NewJobDeduction = typeof jobDeductions.$inferInsert;
