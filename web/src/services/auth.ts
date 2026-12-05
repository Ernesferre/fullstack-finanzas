import { apiFetch } from "./api";
import type { NewUser, User } from "../types";

export async function login(email: string, password: string): Promise<void> {
  const { token } = await apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem("token", token);
}

export function register(data: NewUser): Promise<User> {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function getMe(): Promise<User> {
  return apiFetch("/auth/me");
}

export function logout(): void {
  localStorage.removeItem("token");
}

export function hasToken(): boolean {
  return localStorage.getItem("token") !== null;
}