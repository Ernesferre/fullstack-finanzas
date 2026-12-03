import { AppError } from "./errors.js";

// Trae la cotización del dólar blue desde dolarapi.com
export async function getDolarBlue() {
  const response = await fetch("https://dolarapi.com/v1/dolares/blue");
  if (!response.ok) throw new AppError(502, "No se pudo obtener la cotización del dólar");

  const data = await response.json();
  return { compra: data.compra, venta: data.venta, fecha: data.fechaActualizacion };
}