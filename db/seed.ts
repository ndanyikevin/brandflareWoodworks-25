import { db } from "./drizzle";
import { Customers } from "../db/schema/invoice";

export async function seed() {
  const customersData = [
    { name: "John Doe", phoneNumber: "0712345678" },
    { name: "Jane Smith", phoneNumber: "0723456789" },
    { name: "Mike Tyson", phoneNumber: "0731112223" },
    { name: "Sarah Connor", phoneNumber: "0743334445" },
    { name: "Bruce Wayne", phoneNumber: "0755556667" },
    { name: "Clark Kent", phoneNumber: "0767778889" },
    { name: "Diana Prince", phoneNumber: "0779990001" },
    { name: "Peter Parker", phoneNumber: "0782223334" },
    { name: "Tony Stark", phoneNumber: "0794445556" },
    { name: "Natasha Romanoff", phoneNumber: "0708889990" },
  ];

  const insertedCustomers: { id: number }[] = [];

  for (const data of customersData) {
    const [customer] = await db
      .insert(Customers)
      .values(data)
      .returning({ id: Customers.id }); // <-- this enforces correct type

    insertedCustomers.push(customer); // ✔ TS now accepts this as { id: number }
  }

  console.log("✅ Seeded customers:", insertedCustomers);
}

seed()
  .catch(console.error)
  .finally(() => process.exit());
