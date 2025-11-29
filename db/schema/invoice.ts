import {
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  date,
  numeric,
} from "drizzle-orm/pg-core";

// ---- Invoice Status Enum ----
export const invoiceStatusEnum = pgEnum("status", [
  "open",
  "paid",
  "void",
  "uncollectible",
]);

// ---- Customers Table ----
export const Customers = pgTable("customers", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  name: text("name").notNull(),
  phoneNumber: text("phone_number").unique().notNull(), // main contact
});

// ---- Invoices (Document Header) ----
export const Invoices = pgTable("invoices", {
  id: serial("id").primaryKey().notNull(),
  invoiceNumber: text("invoice_number").unique().notNull(), // e.g. INV-0001
  issueDate: date("issue_date").notNull(),
  dueDate: date("due_date"),
  currency: text("currency").notNull().default("KES"),
  customerId: integer("customerId")
    .notNull()
    .references(() => Customers.id),
  description: text("description").notNull(),
  subTotal: numeric("sub_total").notNull(), // cached computed subtotal
  taxRate: numeric("tax_rate").notNull().default("0"), // % VAT, e.g. 16
  taxTotal: numeric("tax_total").notNull().default("0"), // cached tax amount
  discountTotal: numeric("discount_total").notNull().default("0"),
  total: numeric("total").notNull(), // grand total stored for audit/perf
  status: invoiceStatusEnum("status").notNull().default("open"),
});

// ---- Invoice Line Items ----
export const InvoiceItems = pgTable("invoice_items", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  invoiceId: integer("invoiceId")
    .notNull()
    .references(() => Invoices.id),
  item: text("item").notNull(), // product/service
  quantity: integer("quantity").notNull().default(1),
  unitPrice: numeric("unit_price").notNull(),
  subTotal: numeric("sub_total").notNull(), // quantity × unit_price
});

// ---- Invoice Payments (Customers paying invoices) ----
export const InvoicePayments = pgTable("invoice_payments", {
  id: serial("id").primaryKey().notNull(),
  createTs: timestamp("createTs").defaultNow().notNull(),
  invoiceId: integer("invoiceId")
    .notNull()
    .references(() => Invoices.id),
  amount: numeric("amount").notNull(),
  paymentMethod: text("payment_method"), // bank_transfer, cash, mpesa, etc.
  reference: text("reference"), // optional transaction reference
});


export const statusEnum = pgEnum("status", ["draft", "open", "paid", "void", "badDebt"] as const);
