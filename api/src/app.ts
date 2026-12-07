import express from "express";
import cookieParser from "cookie-parser";
import { prisma } from "./lib/prisma.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { authRouter } from "./routes/auth.routes.js";
import { categoriesRouter } from "./routes/categories.routes.js";
import { transactionsRouter } from "./routes/transactions.routes.js";
import { summaryRouter } from "./routes/summary.routes.js";
import cors from "cors";
import { env } from "./config/env.js";

export const app = express();
app.use(cors({ origin: env.FRONTEND_URL }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ ok: true, db: "conectada" });
});

// Acá van a ir las rutas de auth
app.use("/auth", authRouter);
app.use("/categories", categoriesRouter);
app.use("/transactions", transactionsRouter);
app.use("/summary", summaryRouter);

app.use(errorHandler); // siempre al final