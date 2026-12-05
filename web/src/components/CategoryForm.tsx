import { useState, type FormEvent } from "react";
import { createCategory } from "../services/categories";
import type { MovementType } from "../types";

export function CategoryForm({ onCreated }: { onCreated: () => void }) {
  const [name, setName] = useState("");
  const [type, setType] = useState<MovementType>("EXPENSE");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      await createCategory({ name, type });
      setName("");
      onCreated();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nueva categoría</h2>
      <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={type} onChange={(e) => setType(e.target.value as MovementType)}>
        <option value="EXPENSE">Gasto</option>
        <option value="INCOME">Ingreso</option>
      </select>
      <button type="submit">Crear</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}