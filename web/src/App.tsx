import { useEffect, useState } from "react";
import { getMe, hasToken, logout } from "./services/auth";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import { Button } from "./components/ui/Button";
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
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <h1 className="text-lg font-bold text-slate-800">💰 Mis finanzas</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">Hola, {user.name}</span>
            <Button variant="secondary" onClick={handleLogout}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-6">
        <TransactionsPage />
      </main>
    </div>
  );
}