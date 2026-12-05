import { useEffect, useState } from "react";
import { getTransactions } from "../services/transactions";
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
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [categoriesKey, setCategoriesKey] = useState(0);

  // Movimientos: se recargan al cambiar el mes o al crear uno nuevo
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

  return (
    <div>
      <h2>Movimientos</h2>
      <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {summary && <SummaryCard summary={summary} />}
      <TransactionList transactions={transactions} />
      <TransactionForm categories={categories} onCreated={() => setReloadKey((k) => k + 1)} />
      <CategoryForm onCreated={() => setCategoriesKey((k) => k + 1)} />
    </div>
  );
}