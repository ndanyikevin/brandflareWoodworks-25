// db/schema/job-benefits.ts
import { pgTable, text, serial, numeric, timestamp } from "drizzle-orm/pg-core";
import { jobs } from "./jobs";
import { sql } from "drizzle-orm";

export const jobBenefits = pgTable("job_benefits", {
  id: serial("id").primaryKey(),
  jobId: serial("job_id").references(() => jobs.id).notNull(),
  benefit: text("benefit").notNull(), // e.g "Lunch", "Transport Bonus"
  amount: numeric("amount").notNull().default("0"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`).$onUpdate(() => sql`now()`)
});

export type JobBenefit = typeof jobBenefits.$inferSelect;
export type NewJobBenefit = typeof jobBenefits.$inferInsert;
