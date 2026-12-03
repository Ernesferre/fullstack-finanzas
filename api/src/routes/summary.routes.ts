import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { requireAuth } from "../middlewares/requireAuth.js";
import { getDolarBlue } from "../lib/dolar.js";

export const summaryRouter = Router();
summaryRouter.use(requireAuth);

const summaryQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}$/), // obligatorio, formato "2026-11"
});

// Resumen del mes: total por tipo y moneda
summaryRouter.get("/", async (req, res) => {
  const { month } = summaryQuerySchema.parse(req.query);

  const [year, monthNumber] = month.split("-").map(Number);
  const start = new Date(Date.UTC(year, monthNumber - 1, 1));
  const end = new Date(Date.UTC(year, monthNumber, 1));

  const totals = await prisma.transaction.groupBy({
    by: ["type", "currency"],
    where: { userId: res.locals.userId, date: { gte: start, lt: end } },
    _sum: { amount: true },
  });

  const dolar = await getDolarBlue();

  // Convertir cada total a pesos y sumar ingresos y gastos
  let incomeArs = 0;
  let expenseArs = 0;

  for (const t of totals) {
    const amount = Number(t._sum.amount ?? 0);                         // "20000" → 20000
    const inArs = t.currency === "USD" ? amount * dolar.venta : amount; // USD → pesos

    if (t.type === "INCOME") incomeArs += inArs;
    else expenseArs += inArs;
  }

  res.json({
    month,
    dolar,
    totals,
    totalInArs: {
      income: Math.round(incomeArs * 100) / 100,
      expense: Math.round(expenseArs * 100) / 100,
      balance: Math.round((incomeArs - expenseArs) * 100) / 100,
    },
  });
});
