import { useEffect, useState } from "react";
import { apiFetch } from "./services/api";
import { Login } from "./components/Login";
import { TransactionsPage } from "./pages/TransactionsPage";

type User = { id: string; name: string; email: string };

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  async function loadUser() {
    try {
      setUser(await apiFetch("/auth/me"));
    } catch {
      localStorage.removeItem("token"); // token vencido o inválido: lo borramos
      setUser(null);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (localStorage.getItem("token")) loadUser();
  }, []);

  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  if (!user) return <Login onLogin={loadUser} />;

  return (
    <div>
      <header>
        <span>Hola, {user.name}</span>
        <button onClick={logout}>Cerrar sesión</button>
      </header>
      <TransactionsPage />
    </div>
  );
}