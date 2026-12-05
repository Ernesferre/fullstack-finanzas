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