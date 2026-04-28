import type { FormEvent } from "react";
import type { Beer, FormatItem, TypeItem } from "../../domain/types";

type StocksTabProps = {
  beers: Beer[];
  types: TypeItem[];
  formats: FormatItem[];
  newStock: { idType: string; idFormat: string; quantite: string };
  onNewStockChange: (value: { idType: string; idFormat: string; quantite: string }) => void;
  onCreateStock: (payload: { idType: number; idFormat: number; quantite: number }) => Promise<void>;
  onDeleteStock: (id: number) => Promise<void>;
};

export function StocksTab({
  beers,
  types,
  formats,
  newStock,
  onNewStockChange,
  onCreateStock,
  onDeleteStock,
}: StocksTabProps) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onCreateStock({
      idType: Number(newStock.idType),
      idFormat: Number(newStock.idFormat),
      quantite: Number(newStock.quantite),
    });
    onNewStockChange({ idType: "", idFormat: "", quantite: "" });
  }

  return (
    <section className="panel">
      <h2>Gestion des stocks</h2>
      <form className="inline-form" onSubmit={handleSubmit}>
        <select
          required
          value={newStock.idType}
          onChange={(event) => onNewStockChange({ ...newStock, idType: event.target.value })}
        >
          <option value="">Type</option>
          {types.map((type) => (
            <option key={type.id} value={type.id}>
              {type.libelle}
            </option>
          ))}
        </select>
        <select
          required
          value={newStock.idFormat}
          onChange={(event) => onNewStockChange({ ...newStock, idFormat: event.target.value })}
        >
          <option value="">Format</option>
          {formats.map((format) => (
            <option key={format.id} value={format.id}>
              {format.libelle}
            </option>
          ))}
        </select>
        <input
          required
          type="number"
          min={0}
          placeholder="Quantite"
          value={newStock.quantite}
          onChange={(event) => onNewStockChange({ ...newStock, quantite: event.target.value })}
        />
        <button type="submit">Ajouter</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Format</th>
            <th>Quantite</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {beers.map((beer) => (
            <tr key={beer.id}>
              <td>{beer.type}</td>
              <td>{beer.format}</td>
              <td>{beer.quantite}</td>
              <td>{beer.description}</td>
              <td>
                <button type="button" className="danger" onClick={() => void onDeleteStock(beer.id)}>
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

