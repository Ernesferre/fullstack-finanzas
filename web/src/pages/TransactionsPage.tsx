import { useEffect, useState } from "react";
import { deleteTransaction, getTransactions } from "../services/transactions";
import { getCategories } from "../services/categories";
import { getSummary } from "../services/summary";
import { TransactionForm } from "../components/TransactionForm";
import { TransactionList } from "../components/TransactionList";
import { CategoryForm } from "../components/CategoryForm";
import { SummaryCard } from "../components/SummaryCard";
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
    <div>
      <h2>Movimientos</h2>
      <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {summary && <SummaryCard summary={summary} />}
      <TransactionList transactions={transactions} onEdit={setEditing} onDelete={handleDelete} />
      <TransactionForm
        key={editing?.id ?? "new"}
        categories={categories}
        editing={editing}
        onSaved={handleSaved}
        onCancel={() => setEditing(null)}
      />
      <CategoryForm onCreated={() => setCategoriesKey((k) => k + 1)} />
    </div>
  );
}