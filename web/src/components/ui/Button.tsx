import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "link";

const variants: Record<Variant, string> = {
  primary: "rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50",
  secondary: "rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold text-slate-700 hover:bg-slate-50",
  link: "font-semibold text-blue-600 hover:underline",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return <button {...props} className={`${variants[variant]} ${className}`} />;
}