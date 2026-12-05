import { apiFetch } from "./api";
import type { NewTransaction, Transaction } from "../types";

export function getTransactions(month: string): Promise<Transaction[]> {
  return apiFetch(`/transactions?month=${month}`);
}

export function createTransaction(data: NewTransaction): Promise<Transaction> {
  return apiFetch("/transactions", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateTransaction(id: string, data: NewTransaction): Promise<Transaction> {
  return apiFetch(`/transactions/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteTransaction(id: string): Promise<void> {
  await apiFetch(`/transactions/${id}`, { method: "DELETE" });
}