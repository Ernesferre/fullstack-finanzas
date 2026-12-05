export type MovementType = "INCOME" | "EXPENSE";
export type Currency = "ARS" | "USD";

export type User = {
  id: string;
  name: string;
  email: string;
};

export type NewUser = {
  name: string;
  email: string;
  password: string;
};

export type Category = {
  id: string;
  name: string;
  type: MovementType;
};

export type NewCategory = {
  name: string;
  type: MovementType;
};

export type Transaction = {
  id: string;
  type: MovementType;
  currency: Currency;
  amount: string; // Prisma devuelve Decimal como string
  date: string;
  description: string | null;
  category: { id: string; name: string } | null;
};

export type NewTransaction = {
  type: MovementType;
  currency: Currency;
  amount: number;
  date: string;
  description?: string;
  categoryId?: string;
};

export type Summary = {
  month: string;
  dolar: { compra: number; venta: number; fecha: string };
  totalInArs: { income: number; expense: number; balance: number };
};