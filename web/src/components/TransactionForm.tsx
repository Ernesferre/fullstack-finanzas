import { useState, type FormEvent } from "react";
import { createTransaction, updateTransaction } from "../services/transactions";
import type { Category, Currency, MovementType, Transaction } from "../types";
import { Input } from "./ui/Input";
import { Select } from "./ui/Select";
import { Button } from "./ui/Button";

function today() {
  return new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD" en hora local
}

type Props = {
  categories: Category[];
  editing: Transaction | null; // null = crear, con valor = editar
  onSaved: () => void;
  onCancel: () => void;
};

export function TransactionForm({ categories, editing, onSaved, onCancel }: Props) {
  // Si estamos editando, los campos arrancan con los datos del movimiento
  const [type, setType] = useState<MovementType>(editing?.type ?? "EXPENSE");
  const [currency, setCurrency] = useState<Currency>(editing?.currency ?? "ARS");
  const [amount, setAmount] = useState(editing?.amount ?? "");
  const [date, setDate] = useState(editing ? editing.date.slice(0, 10) : today());
  const [description, setDescription] = useState(editing?.description ?? "");
  const [categoryId, setCategoryId] = useState(editing?.category?.id ?? "");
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

    const data = {
      type,
      currency,
      amount: Number(amount),
      date,
      description: description || undefined,
      categoryId: categoryId || undefined,
    };

    try {
      if (editing) {
        await updateTransaction(editing.id, data);
      } else {
        await createTransaction(data);
        setAmount("");
        setDescription("");
        setCategoryId("");
      }
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h3 className="text-lg font-semibold text-slate-800">{editing ? "Editar movimiento" : "Nuevo movimiento"}</h3>

      <div className="grid grid-cols-2 gap-3">
        <Select value={type} onChange={(e) => handleTypeChange(e.target.value as MovementType)}>
          <option value="EXPENSE">Gasto</option>
          <option value="INCOME">Ingreso</option>
        </Select>
        <Select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)}>
          <option value="ARS">ARS</option>
          <option value="USD">USD</option>
        </Select>
      </div>

      <Select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
        <option value="">Sin categoría</option>
        {filteredCategories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </Select>

      <Input type="number" step="0.01" placeholder="Monto" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <Input placeholder="Descripción (opcional)" value={description} onChange={(e) => setDescription(e.target.value)} />

      <div className="flex gap-2">
        <Button type="submit" className="flex-1">
          {editing ? "Guardar cambios" : "Guardar"}
        </Button>
        {editing && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}