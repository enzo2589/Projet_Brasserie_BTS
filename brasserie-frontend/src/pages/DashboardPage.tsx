import { useEffect, useMemo, useState } from "react";

import * as api from "../api/brasserieApi";
import { API_BASE, PRODUCT_CARDS } from "../config";
import type { Beer, FormatItem, TabKey, TypeItem } from "../domain/types";
import { HeroGrid } from "../components/HeroGrid";
import { StatsBar } from "../components/StatsBar";
import { Tabs } from "../components/Tabs";
import { Topbar } from "../components/Topbar";
import { FormatsTab } from "./tabs/FormatsTab";
import { StocksTab } from "./tabs/StocksTab";
import { TypesTab } from "./tabs/TypesTab";

type DashboardPageProps = {
  onLogout: () => void;
};

export function DashboardPage({ onLogout }: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("stocks");

  const [beers, setBeers] = useState<Beer[]>([]);
  const [types, setTypes] = useState<TypeItem[]>([]);
  const [formats, setFormats] = useState<FormatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [newStock, setNewStock] = useState({ idType: "", idFormat: "", quantite: "" });
  const [newType, setNewType] = useState({ libelle: "", description: "" });
  const [editingType, setEditingType] = useState<TypeItem | null>(null);
  const [newFormat, setNewFormat] = useState("");
  const [editingFormat, setEditingFormat] = useState<FormatItem | null>(null);

  const totalStock = useMemo(
    () => beers.reduce((sum, item) => sum + Number(item.quantite || 0), 0),
    [beers],
  );

  async function loadData() {
    try {
      setLoading(true);
      setError(null);
      const [beersData, typesData, formatsData] = await Promise.all([
        api.getBeers(),
        api.getTypes(),
        api.getFormats(),
      ]);
      setBeers(beersData);
      setTypes(typesData);
      setFormats(formatsData);
    } catch (loadError) {
      const message = loadError instanceof Error ? loadError.message : "Erreur inconnue";
      setError(`${message}. Verifie que le backend Dart tourne bien sur ${API_BASE}.`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadData();
  }, []);

  async function handleCreateStock(payload: { idType: number; idFormat: number; quantite: number }) {
    await api.createStock(payload);
    await loadData();
  }

  async function handleDeleteStock(id: number) {
    const confirmed = window.confirm("Confirmer la suppression de ce produit du stock ?");
    if (!confirmed) return;
    await api.deleteStock(id);
    await loadData();
  }

  async function handleCreateType(payload: { libelle: string; description: string }) {
    await api.createType(payload);
    await loadData();
  }

  async function handleUpdateType(payload: TypeItem) {
    await api.updateType(payload.id, { libelle: payload.libelle, description: payload.description });
    await loadData();
  }

  async function handleDeleteType(id: number) {
    const response = await api.deleteType(id);
    if (!response.ok) {
      alert("Impossible de supprimer ce type car il est utilise par un stock.");
    }
    await loadData();
  }

  async function handleCreateFormat(payload: { libelle: string }) {
    await api.createFormat(payload);
    await loadData();
  }

  async function handleUpdateFormat(payload: FormatItem) {
    await api.updateFormat(payload.id, { libelle: payload.libelle });
    await loadData();
  }

  async function handleDeleteFormat(id: number) {
    await api.deleteFormat(id);
    await loadData();
  }

  return (
    <main className="app-shell">
      <Topbar onLogout={onLogout} />

      <HeroGrid cards={PRODUCT_CARDS} />

      <StatsBar
        beersCount={beers.length}
        totalStock={totalStock}
        typesCount={types.length}
        formatsCount={formats.length}
      />

      <Tabs activeTab={activeTab} onChange={setActiveTab} />

      {loading && <p className="state">Chargement...</p>}
      {error && <p className="state error">{error}</p>}

      {!loading && !error && activeTab === "stocks" && (
        <StocksTab
          beers={beers}
          types={types}
          formats={formats}
          newStock={newStock}
          onNewStockChange={setNewStock}
          onCreateStock={handleCreateStock}
          onDeleteStock={handleDeleteStock}
        />
      )}

      {!loading && !error && activeTab === "types" && (
        <TypesTab
          types={types}
          newType={newType}
          editingType={editingType}
          onNewTypeChange={setNewType}
          onEditingTypeChange={setEditingType}
          onCreateType={handleCreateType}
          onUpdateType={handleUpdateType}
          onDeleteType={handleDeleteType}
        />
      )}

      {!loading && !error && activeTab === "formats" && (
        <FormatsTab
          formats={formats}
          newFormat={newFormat}
          editingFormat={editingFormat}
          onNewFormatChange={setNewFormat}
          onEditingFormatChange={setEditingFormat}
          onCreateFormat={handleCreateFormat}
          onUpdateFormat={handleUpdateFormat}
          onDeleteFormat={handleDeleteFormat}
        />
      )}
    </main>
  );
}

