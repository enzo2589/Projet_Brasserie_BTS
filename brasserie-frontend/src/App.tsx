import { useState } from "react";

import { isAdminAuthenticated, setAdminAuthenticated } from "./auth/session";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";

export default function App() {
  const [isAuthenticated, setIsAuthenticatedState] = useState(isAdminAuthenticated());

  function handleAuthenticated() {
    setAdminAuthenticated(true);
    setIsAuthenticatedState(true);
  }

  function handleLogout() {
    setAdminAuthenticated(false);
    setIsAuthenticatedState(false);
  }

  if (!isAuthenticated) {
    return <LoginPage onAuthenticated={handleAuthenticated} />;
  }

  return <DashboardPage onLogout={handleLogout} />;
}
