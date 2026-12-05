import { useState, type FormEvent } from "react";
import { createTransaction } from "../services/transactions";
import type { Category, Currency, MovementType } from "../types";

function today() {
  return new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD" en hora local
}

type Props = {
  categories: Category[];
  onCreated: () => void;
};

export function TransactionForm({ categories, onCreated }: Props) {
  const [type, setType] = useState<MovementType>("EXPENSE");
  const [currency, setCurrency] = useState<Currency>("ARS");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(today());
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [error, setError] = useState("");

  // Solo las categorías del tipo elegido (gasto o ingreso)
  const filteredCategories = categories.filter((c) => c.type === type);

  function handleTypeChange(newType: MovementType) {
    setType(newType);
    setCategoryId(""); // la categoría elegida ya no corresponde al nuevo tipo
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      await createTransaction({
        type,
        currency,
        amount: Number(amount),
        date,
        description: description || undefined,
        categoryId: categoryId || undefined,
      });
      setAmount("");
      setDescription("");
      setCategoryId("");
      onCreated();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Nuevo movimiento</h2>
      <select value={type} onChange={(e) => handleTypeChange(e.target.value as MovementType)}>
        <option value="EXPENSE">Gasto</option>
        <option value="INCOME">Ingreso</option>
      </select>
      <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
        <option value="ARS">ARS</option>
        <option value="USD">USD</option>
      </select>
      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
        <option value="">Sin categoría</option>
        {filteredCategories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <input type="number" step="0.01" placeholder="Monto" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input placeholder="Descripción (opcional)" value={description} onChange={(e) => setDescription(e.target.value)} />
      <button type="submit">Guardar</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}