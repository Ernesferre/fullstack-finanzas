const API_URL = import.meta.env.VITE_API_URL;
// API_URL=http://localhost:3000

export async function apiFetch(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) throw new Error(data?.error ?? "Error inesperado");
  return data;
}
