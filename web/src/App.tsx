import { useEffect, useState } from "react";
import { getMe, hasToken, logout } from "./services/auth";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { TransactionsPage } from "./pages/TransactionsPage";
import type { User } from "./types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [showRegister, setShowRegister] = useState(false);

  async function loadUser() {
    try {
      setUser(await getMe());
    } catch {
      logout(); // token vencido o inválido: lo borramos
      setUser(null);
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (hasToken()) loadUser();
  }, []);

  function handleLogout() {
    logout();
    setUser(null);
    setShowRegister(false);
  }

  if (!user) {
    return showRegister ? (
      <Register onRegistered={loadUser} onGoToLogin={() => setShowRegister(false)} />
    ) : (
      <Login onLogin={loadUser} onGoToRegister={() => setShowRegister(true)} />
    );
  }

  return (
    <div>
      <header>
        <span>Hola, {user.name}</span>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </header>
      <TransactionsPage />
    </div>
  );
}