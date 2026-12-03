import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../lib/errors.js";
import { requireAuth } from "../middlewares/requireAuth.js";

export const transactionsRouter = Router();
transactionsRouter.use(requireAuth);

const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  currency: z.enum(["ARS", "USD"]),
  amount: z.number().positive(),
  date: z.coerce.date(),
  description: z.string().optional(),
  categoryId: z.string().optional(),
});

// Crear un movimiento
transactionsRouter.post("/", async (req, res) => {
  const data = transactionSchema.parse(req.body);

  // Si trae categoría, verificar que sea del usuario
  if (data.categoryId) {
    const category = await prisma.category.findFirst({
      where: { id: data.categoryId, userId: res.locals.userId },
    });
    if (!category) throw new AppError(404, "Categoría no encontrada");
  }

  const transaction = await prisma.transaction.create({
    data: { ...data, userId: res.locals.userId },
  });
  res.status(201).json(transaction);
});

// Listar mis movimientos, del más nuevo al más viejo
transactionsRouter.get("/", async (_req, res) => {
  const transactions = await prisma.transaction.findMany({
    where: { userId: res.locals.userId },
    orderBy: { date: "desc" },
    include: { category: true },
  });
  res.json(transactions);
});

// Borrar un movimiento
transactionsRouter.delete("/:id", async (req, res) => {
  const result = await prisma.transaction.deleteMany({
    where: { id: req.params.id, userId: res.locals.userId },
  });

  if (result.count === 0) throw new AppError(404, "Movimiento no encontrado");

  res.status(204).send();
});


// Editar un movimiento
transactionsRouter.patch("/:id", async (req, res) => {
  const data = transactionSchema.partial().parse(req.body);

  // Si cambia la categoría, verificar que sea del usuario
  if (data.categoryId) {
    const category = await prisma.category.findFirst({
      where: { id: data.categoryId, userId: res.locals.userId },
    });
    if (!category) throw new AppError(404, "Categoría no encontrada");
  }

  const result = await prisma.transaction.updateMany({
    where: { id: req.params.id, userId: res.locals.userId },
    data,
  });
  if (result.count === 0) throw new AppError(404, "Movimiento no encontrado");

  // updateMany no devuelve el movimiento, así que lo buscamos para responder
  const transaction = await prisma.transaction.findUnique({ where: { id: req.params.id } });
  res.json(transaction);
});
