// db/seed/allowances.ts
import { db } from "../drizzle";
import { allowances } from "../schema/allowances";

export const seedAllowances = async (employeeIds: number[]) => {
  console.log("🌱 Seeding allowances...");

  const allowanceTypes = [
    { type: "Transport", amount: "3000" },
    { type: "Meal", amount: "2500" },
    { type: "Housing", amount: "10000" },
    { type: "Bonus", amount: "5000" }
  ];

  const data = employeeIds.flatMap(id =>
    allowanceTypes.map(a => ({
      employee_id: id,
      type: a.type,
      amount: a.amount,
      is_percentage: false,
      created_at: new Date(),
      updated_at: new Date()
    }))
  );

  await db.insert(allowances).values(data);
  console.log("✅ Allowances seeded");
};
