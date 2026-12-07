import { useEffect, useState } from "react";
import { deleteTransaction, getTransactions } from "../services/transactions";
import { getCategories } from "../services/categories";
import { getSummary } from "../services/summary";
import { TransactionForm } from "../components/TransactionForm";
import { TransactionList } from "../components/TransactionList";
import { CategoryForm } from "../components/CategoryForm";
import { SummaryCard } from "../components/SummaryCard";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import type { Category, Summary, Transaction } from "../types";

function currentMonth() {
  return new Date().toLocaleDateString("en-CA").slice(0, 7); // "YYYY-MM"
}

export function TransactionsPage() {
  const [month, setMonth] = useState(currentMonth());
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [categoriesKey, setCategoriesKey] = useState(0);

  // Movimientos: se recargan al cambiar el mes, al crear, editar o borrar
  useEffect(() => {
    getTransactions(month)
      .then((data) => {
        setTransactions(data);
        setError("");
      })
      .catch((err: Error) => setError(err.message));
  }, [month, reloadKey]);

  // Resumen: mismas dependencias que los movimientos
  useEffect(() => {
    getSummary(month)
      .then(setSummary)
      .catch((err: Error) => setError(err.message));
  }, [month, reloadKey]);

  // Categorías: se cargan al entrar y al crear una nueva
  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch((err: Error) => setError(err.message));
  }, [categoriesKey]);

  function handleSaved() {
    setEditing(null);
    setReloadKey((k) => k + 1);
  }

  async function handleDelete(id: string) {
    if (!window.confirm("¿Borrar este movimiento?")) return;
    try {
      await deleteTransaction(id);
      if (editing?.id === id) setEditing(null); // si lo estabas editando, salir de edición
      setReloadKey((k) => k + 1);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold text-slate-800">Movimientos</h2>
        <div className="w-44">
          <Input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
        </div>
      </div>

      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

      {summary && <SummaryCard summary={summary} />}

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="overflow-x-auto lg:col-span-2">
          <TransactionList transactions={transactions} onEdit={setEditing} onDelete={handleDelete} />
        </Card>

        <div className="space-y-6">
          <Card>
            <TransactionForm
              key={editing?.id ?? "new"}
              categories={categories}
              editing={editing}
              onSaved={handleSaved}
              onCancel={() => setEditing(null)}
            />
          </Card>
          <Card>
            <CategoryForm onCreated={() => setCategoriesKey((k) => k + 1)} />
          </Card>
        </div>
      </div>
    </div>
  );
}