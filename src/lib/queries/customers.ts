"use server";

import { db } from "@/db";
import {
  customers,
  CustomerType,
  CreditLogType,
  editCreditLog,
} from "@/db/schema";
import { ilike, or, sql, eq } from "drizzle-orm";

// Get Customer
export async function getCustomers() {
  try {
    const allCustomers = await db.select().from(customers);
    return allCustomers;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Customer Search
const ITEMS_PER_PAGE = 10;

export async function getCustomerSearch(
  searchText: string,
  currentPage: number,
) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;

  try {
    const results = await db
      .select()
      .from(customers)
      .where(
        or(
          ilike(customers.email, `%${searchText}%`),
          ilike(customers.phone, `%${searchText}%`),
          sql`lower(${customers.customerName}) ILIKE ${`%${searchText}%`}`,
        ),
      )
      .orderBy(customers.customerName)
      .limit(ITEMS_PER_PAGE)
      .offset(offset);
    return results;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// Creat Customer
export async function creatCustomer(
  customer: Omit<CustomerType, "id" | "createdAt" | "updatedAt">,
) {
  try {
    await db.insert(customers).values(customer);
  } catch (error) {
    console.error(error);
    return { error: "Failed to Create Customer" };
  }
}

// Edit Customer
export async function updateCustomer(
  customer: Omit<CustomerType, "createdAt" | "updatedAt">,
) {
  try {
    await db
      .update(customers)
      .set(customer)
      .where(eq(customers.id, customer.id));
  } catch (error) {
    console.error(error);
    return { error: "Failed to Update Customer" };
  }
}

// Edit Credit
export async function editCreditDebit(
  customer: Omit<CustomerType, "createdAt" | "updatedAt">,
  credit: Omit<CreditLogType, "id" | "createdAt" | "updatedAt">,
) {
  try {
    await db
      .update(customers)
      .set(customer)
      .where(eq(customers.id, customer.id));
    await db.insert(editCreditLog).values(credit);
  } catch (error) {
    console.error(error);
    return { error: "Faile to adjust Credit" };
  }
}
