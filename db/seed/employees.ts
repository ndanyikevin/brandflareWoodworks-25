// db/seed/employees.ts
import { db } from "../drizzle";
import { employees } from "../schema/employees";

export const seedEmployees = async () => {
  console.log("🌱 Seeding employees...");

  const data = [
    { name: "Alice Mwangi",  phone: "0711000001", basic_salary: "45000", department: "Engineering" },
    { name: "Brian Otieno",  phone: "0711000002", basic_salary: "38000", department: "Lab Supplies" },
    { name: "Carol Njeri",   phone: "0711000003", basic_salary: "52000", department: "Finance" },
    { name: "David Wekesa",  phone: "0711000004", basic_salary: "41000", department: "Procurement" },
    { name: "Eunice Akinyi", phone: "0711000005", basic_salary: "37000", department: "HR" },
    { name: "Felix Kimani",  phone: "0711000006", basic_salary: "33000", department: "Logistics" },
    { name: "Grace Wambui",  phone: "0711000007", basic_salary: "49000", department: "Support" },
    { name: "Henry Kibet",   phone: "0711000008", basic_salary: "36000", department: "Lab Supplies" },
    { name: "Irene Wafula",  phone: "0711000009", basic_salary: "47000", department: "Marketing" },
    { name: "John Mutua",    phone: "0711000010", basic_salary: "34000", department: "Operations" }
  ];

  const inserted = await db.insert(employees).values(data).returning({ id: employees.id });
  console.log("✅ Employees seeded:", inserted.map(e => e.id));

  return inserted.map(e => e.id); // return IDs for next seeds
};
