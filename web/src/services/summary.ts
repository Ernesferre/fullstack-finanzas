import { apiFetch } from "./api";
import type { Summary } from "../types";

export function getSummary(month: string): Promise<Summary> {
  return apiFetch(`/summary?month=${month}`);
}