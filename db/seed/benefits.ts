// db/seed/benefits.ts
import { db } from "../drizzle";
import { jobBenefits } from "../schema/job-benefits";

export const seedBenefits = async (jobIds: number[]) => {
  console.log("🌱 Seeding job benefits...");

  const types = ["Performance Bonus", "Overtime"];

  const data = Array.from({ length: 20 }).map((_, i) => ({
    job_id: jobIds[i % jobIds.length],
    benefit: types[i % types.length],
    amount: (Math.floor(Math.random() * 1000) + 100).toString(),
    created_at: new Date(),
    updated_at: new Date()
  }));

  await db.insert(jobBenefits).values(data);
  console.log("✅ Benefits seeded");
};
