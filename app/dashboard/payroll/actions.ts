// app/dashboard/payroll/actions.ts
"use server";

import { db } from "@/db/drizzle";
import { workers } from "@/db/schema/workers";
import { sendB2C } from "@/lib/mpesa";
import { payroll } from "@/db/schema/payroll";

export async function runPayroll() {
  const allWorkers = await db.select().from(workers);

  for (const w of allWorkers) {
    const mpesaRes = await sendB2C(w.phone, w.salary);

    await db.insert(payroll).values({
      workerId: w.id,
      amount: w.salary,
      status: "sent",
      mpesaTransactionId: mpesaRes?.ConversationID || null,
    });
  }

  return { success: true };
}
