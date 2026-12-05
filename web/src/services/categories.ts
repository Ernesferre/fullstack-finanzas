import { apiFetch } from "./api";
import type { Category, NewCategory } from "../types";

export function getCategories(): Promise<Category[]> {
  return apiFetch("/categories");
}

export function createCategory(data: NewCategory): Promise<Category> {
  return apiFetch("/categories", {
    method: "POST",
    body: JSON.stringify(data),
  });
}