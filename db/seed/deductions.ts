// db/seed/deductions.ts
import { db } from "../drizzle";
import { jobDeductions } from "../schema/job-deductions";

export const seedDeductions = async (jobIds: number[]) => {
  console.log("🌱 Seeding job deductions...");

  const reasons = ["Late Penalty", "Damage Fee", "Compliance Deduction"];

  const data = Array.from({ length: 20 }).map((_, i) => ({
    job_id: jobIds[i % jobIds.length],
    deduction: reasons[i % reasons.length],
    amount: (Math.floor(Math.random() * 700) + 50).toString(),
    created_at: new Date(),
    updated_at: new Date()
  }));

  await db.insert(jobDeductions).values(data);
  console.log("✅ Deductions seeded");
};
