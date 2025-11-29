// db/schema/job-payments.ts
import { pgTable, serial, timestamp, numeric, text } from "drizzle-orm/pg-core";
import { jobs } from "./jobs";
import { employees } from "./employees";
import { sql } from "drizzle-orm";

export const jobPayments = pgTable("job_payments", {
  id: serial("id").primaryKey(),
  jobId: serial("job_id").references(() => jobs.id).notNull(),
  employeeId: serial("employee_id").references(() => employees.id).notNull(),
  amountPaid: numeric("amount_paid").notNull(),
  notes: text("notes"), // optional payment description
  paidAt: timestamp("paid_at").default(sql`now()`),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`).$onUpdate(() => sql`now()`)
});

export type JobPayment = typeof jobPayments.$inferSelect;
export type NewJobPayment = typeof jobPayments.$inferInsert;
