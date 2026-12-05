import type { Summary } from "../types";

function formatArs(value: number) {
  return value.toLocaleString("es-AR", { style: "currency", currency: "ARS" });
}

export function SummaryCard({ summary }: { summary: Summary }) {
  const { totalInArs, dolar } = summary;

  return (
    <section>
      <h2>Resumen del mes</h2>
      <p style={{ color: "green" }}>Ingresos: {formatArs(totalInArs.income)}</p>
      <p style={{ color: "red" }}>Gastos: {formatArs(totalInArs.expense)}</p>
      <p>
        <strong>Balance: {formatArs(totalInArs.balance)}</strong>
      </p>
      <small>
        Dólar blue usado: {formatArs(dolar.venta)} (actualizado {new Date(dolar.fecha).toLocaleString("es-AR")})
      </small>
    </section>
  );
}