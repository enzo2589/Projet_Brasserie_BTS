type TopbarProps = {
  onLogout: () => void;
};

export function Topbar({ onLogout }: TopbarProps) {
  return (
    <header className="topbar">
      <div>
        <h1>Brasserie Terroir et Savoirs</h1>
        <p>Gestion des stocks, des types et des formats produits</p>
      </div>
      <button onClick={onLogout} className="ghost-button" type="button">
        Deconnexion
      </button>
    </header>
  );
}

