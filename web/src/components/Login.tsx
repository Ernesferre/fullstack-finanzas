import { useState, type FormEvent } from "react";
import { login } from "../services/auth";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

type Props = {
  onLogin: () => void;
  onGoToRegister: () => void;
};

export function Login({ onLogin, onGoToRegister }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      onLogin();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-8 shadow-md">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800">Iniciar sesión</h1>
          <p className="text-sm text-slate-500">Tus finanzas en pesos y dólares</p>
        </div>

        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Entrando..." : "Entrar"}
        </Button>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <p className="text-center text-sm text-slate-600">
          ¿No tenés cuenta?{" "}
          <Button type="button" variant="link" onClick={onGoToRegister}>
            Crear cuenta
          </Button>
        </p>
      </form>
    </div>
  );
}