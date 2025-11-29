// db/seeds/jobs.ts
import { db } from "../drizzle";
import { jobs } from "../schema/jobs";

export async function seedJobs() {
  // Hardcoded employee IDs
  const employeeIds = [1,2,3,4,5,6,7,8,9,10];

  const jobsData = Array.from({ length: 15 }).map((_, i) => {
    const empId = employeeIds[i % employeeIds.length];
    const completed = Math.random() > 0.3;

    return {
      employeeId: empId,
      title: `Job ${i + 1}`,
      description: `Work for job ${i + 1}`,
      payAmount: (Math.floor(Math.random() * 5000) + 2000).toString(),
      isPaid: completed,
      completedAt: completed ? new Date() : null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  });

  await db.insert(jobs).values(jobsData);
  console.log(`✅ Seeded ${jobsData.length} jobs!`);
}

// Optional: allow direct run
if (require.main === module) {
  seedJobs().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
