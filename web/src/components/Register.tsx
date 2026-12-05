import { useState, type FormEvent } from "react";
import { login, register } from "../services/auth";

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

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      await register({ name, email, password });
      await login(email, password); // entra directo después de registrarse
      onRegistered();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Crear cuenta</h1>
      <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} />
      <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input
        type="password"
        placeholder="Contraseña (mínimo 8)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={8}
      />
      <input
        type="password"
        placeholder="Repetir contraseña"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required
      />
      <button type="submit">Registrarme</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>
        ¿Ya tenés cuenta?{" "}
        <button type="button" onClick={onGoToLogin}>
          Iniciar sesión
        </button>
      </p>
    </form>
  );
}