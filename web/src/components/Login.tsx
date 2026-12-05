import { useState, type FormEvent } from "react";
import { login } from "../services/auth";

type Props = {
  onLogin: () => void;
  onGoToRegister: () => void;
};

export function Login({ onLogin, onGoToRegister }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      onLogin();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Iniciar sesión</h1>
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button type="submit">Entrar</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>
        ¿No tenés cuenta?{" "}
        <button type="button" onClick={onGoToRegister}>
          Crear cuenta
        </button>
      </p>
    </form>
  );
}