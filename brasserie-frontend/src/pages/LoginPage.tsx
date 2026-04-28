import type { FormEvent } from "react";
import { ADMIN_LOGIN, ADMIN_PASSWORD } from "../auth/constants";

type LoginPageProps = {
  onAuthenticated: () => void;
};

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const login = String(formData.get("login") ?? "");
    const password = String(formData.get("password") ?? "");

    if (login === ADMIN_LOGIN && password === ADMIN_PASSWORD) {
      onAuthenticated();
      return;
    }
    alert(`Identifiants invalides. Utilise ${ADMIN_LOGIN} / ${ADMIN_PASSWORD}`);
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <img src="/assets/brasserie_logo.png" alt="Brasserie Terroir et Savoirs" className="logo" />
        <h1>Espace administration des stocks</h1>
        <p>Connexion securisee reservee au personnel de la brasserie.</p>
        <form onSubmit={handleLogin}>
          <label>
            Identifiant
            <input name="login" type="text" required />
          </label>
          <label>
            Mot de passe
            <input name="password" type="password" required />
          </label>
          <button type="submit">Se connecter</button>
        </form>
      </div>
    </main>
  );
}

