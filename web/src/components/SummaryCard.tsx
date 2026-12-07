import type { Summary } from "../types";
import { Card } from "./ui/Card";

function formatArs(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

export function SummaryCard({ summary }: { summary: Summary }) {
  const { totalInArs, dolar } = summary;

  return (
    <div className="space-y-2">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Ingresos</p>
          <p className="text-2xl font-bold text-green-600">{formatArs(totalInArs.income)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Gastos</p>
          <p className="text-2xl font-bold text-red-600">{formatArs(totalInArs.expense)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Balance</p>
          <p className={`text-2xl font-bold ${totalInArs.balance >= 0 ? "text-slate-800" : "text-red-600"}`}>
            {formatArs(totalInArs.balance)}
          </p>
        </Card>
      </div>
      <p className="text-xs text-slate-500">
        Montos en USD convertidos al dólar blue venta: {formatArs(dolar.venta)} (actualizado{" "}
        {new Date(dolar.fecha).toLocaleString("es-AR")})
      </p>
    </div>
  );
}