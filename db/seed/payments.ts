// db/seeds/payments.ts
import { db } from "../drizzle";
import { jobPayments } from "../schema/job-payments";

// Hardcoded job and employee IDs (make sure these match your seeded jobs/employees)
const paymentsData = [
  {
    jobId: 1,
    employeeId: 1,
    amountPaid: "5000",
    notes: "Auto-seed payment",
    paidAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    jobId: 2,
    employeeId: 2,
    amountPaid: "4200",
    notes: "Auto-seed payment",
    paidAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    jobId: 3,
    employeeId: 3,
    amountPaid: "6100",
    notes: "Auto-seed payment",
    paidAt: new Date(),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  // Add more entries as needed...
];

export async function seedJobPayments() {
  try {
    console.log("🌱 Seeding payments...");

    await db.insert(jobPayments).values(paymentsData);

    console.log(`✅ Seeded ${paymentsData.length} job payments!`);
  } catch (err) {
    console.error("❌ Failed to seed payments:", err);
  } finally {
    process.exit(0);
  }
}

seedJobPayments();
