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
  if (transactions.length === 0) {
    return <p className="py-8 text-center text-slate-500">No hay movimientos este mes.</p>;
  }

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-slate-200 text-left text-slate-500">
          <th className="pb-3 font-medium">Fecha</th>
          <th className="pb-3 font-medium">Descripción</th>
          <th className="pb-3 font-medium">Categoría</th>
          <th className="pb-3 text-right font-medium">Monto</th>
          <th className="pb-3"></th>
        </tr>
      </thead>
      <tbody>
        {transactions.map((t) => (
          <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
            <td className="py-3 text-slate-600">{formatDate(t.date)}</td>
            <td className="py-3 text-slate-800">{t.description ?? "-"}</td>
            <td className="py-3">
              {t.category ? (
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-600">{t.category.name}</span>
              ) : (
                <span className="text-slate-400">-</span>
              )}
            </td>
            <td className={`py-3 text-right font-semibold ${t.type === "INCOME" ? "text-green-600" : "text-red-600"}`}>
              {t.type === "INCOME" ? "+" : "-"} {t.currency} {formatAmount(t.amount)}
            </td>
            <td className="py-3 text-right whitespace-nowrap">
              <button onClick={() => onEdit(t)} title="Editar" className="rounded p-1 hover:bg-slate-200">
                ✏️
              </button>
              <button onClick={() => onDelete(t.id)} title="Borrar" className="rounded p-1 hover:bg-red-100">
                🗑
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}