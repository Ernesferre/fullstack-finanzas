import type { Transaction } from "../types";

function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.slice(0, 10).split("-");
  return `${day}/${month}/${year}`;
}

function formatAmount(amount: string) {
  return Number(amount).toLocaleString("es-AR", { minimumFractionDigits: 2 });
}

type Props = {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;
};

export function TransactionList({ transactions, onEdit, onDelete }: Props) {
  if (transactions.length === 0) return <p>No hay movimientos este mes.</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Descripción</th>
          <th>Categoría</th>
          <th>Monto</th>
          <th></th>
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
            <td>
              <button onClick={() => onEdit(t)} title="Editar">
                ✏️
              </button>
              <button onClick={() => onDelete(t.id)} title="Borrar">
                🗑
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}