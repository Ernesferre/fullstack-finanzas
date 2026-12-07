import { useState, type FormEvent } from "react";
import { createCategory } from "../services/categories";
import type { MovementType } from "../types";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";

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
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-lg font-semibold text-slate-800">Nueva categoría</h3>
      <Input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
      <Select value={type} onChange={(e) => setType(e.target.value as MovementType)}>
        <option value="EXPENSE">Gasto</option>
        <option value="INCOME">Ingreso</option>
      </Select>
      <Button type="submit" variant="secondary" className="w-full">
        Crear categoría
      </Button>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}