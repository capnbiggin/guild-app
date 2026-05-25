import {
  pgTable,
  serial,
  varchar,
  boolean,
  timestamp,
  integer,
  text,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  customerName: varchar("customer_name").notNull(),
  amount: integer("amount").notNull().default(0),
  email: varchar("email").unique(),
  phone: varchar("phone").unique(),
  notes: text("notes"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const editCreditLog = pgTable("editCreditLog", {
  id: serial("id").primaryKey(),
  customerId: integer("customer_id")
    .notNull()
    .references(() => customers.id),
  amount: integer("amount").notNull(),
  memo: text("memo").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at")
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

// Create relations
export const customersRelations = relations(customers, ({ many }) => ({
  tickets: many(editCreditLog),
}));

export const creditDebitRelations = relations(editCreditLog, ({ one }) => ({
  customer: one(customers, {
    fields: [editCreditLog.customerId],
    references: [customers.id],
  }),
}));

export type CustomerType = typeof customers.$inferSelect;
export type CreditLogType = typeof editCreditLog.$inferSelect;
