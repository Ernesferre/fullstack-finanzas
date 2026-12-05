import type { Transaction } from "../types";

function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}

function formatAmount(amount: string) {
  return Number(amount).toLocaleString("es-AR", { minimumFractionDigits: 2 });
}

export function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) return <p>No hay movimientos este mes.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Descripción</th>
          <th>Categoría</th>
          <th>Monto</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id}>
            <td>{formatDate(t.date)}</td>
            <td>{t.description ?? "-"}</td>
            <td>{t.category?.name ?? "-"}</td>
            <td style={{ color: t.type === "INCOME" ? "green" : "red" }}>
              {t.type === "INCOME" ? "+" : "-"} {t.currency} {formatAmount(t.amount)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}