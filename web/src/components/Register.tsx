import { useState, type FormEvent } from "react";
import { login, register } from "../services/auth";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";

type Props = {
  onRegistered: () => void;
  onGoToLogin: () => void;
};

export function Register({ onRegistered, onGoToLogin }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    try {
      await register({ name, email, password });
      await login(email, password); // entra directo después de registrarse
      onRegistered();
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
          <h1 className="text-2xl font-bold text-slate-800">Crear cuenta</h1>
          <p className="text-sm text-slate-500">Empezá a registrar tus movimientos</p>
        </div>

        <Input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
        <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Input
          type="password"
          placeholder="Contraseña (mínimo 8)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <Input
          type="password"
          placeholder="Repetir contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Creando cuenta..." : "Registrarme"}
        </Button>

        {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>}

        <p className="text-center text-sm text-slate-600">
          ¿Ya tenés cuenta?{" "}
          <Button type="button" variant="link" onClick={onGoToLogin}>
            Iniciar sesión
          </Button>
        </p>
      </form>
    </div>
  );
}