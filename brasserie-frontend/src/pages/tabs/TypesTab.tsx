import type { FormEvent } from "react";
import type { TypeItem } from "../../domain/types";

type TypesTabProps = {
  types: TypeItem[];
  newType: { libelle: string; description: string };
  editingType: TypeItem | null;
  onNewTypeChange: (value: { libelle: string; description: string }) => void;
  onEditingTypeChange: (value: TypeItem | null) => void;
  onCreateType: (payload: { libelle: string; description: string }) => Promise<void>;
  onUpdateType: (payload: TypeItem) => Promise<void>;
  onDeleteType: (id: number) => Promise<void>;
};

export function TypesTab({
  types,
  newType,
  editingType,
  onNewTypeChange,
  onEditingTypeChange,
  onCreateType,
  onUpdateType,
  onDeleteType,
}: TypesTabProps) {
  async function handleDeleteType(item: TypeItem) {
    const confirmed = window.confirm(
      `Confirmer la suppression du type "${item.libelle}" ?`,
    );
    if (!confirmed) return;
    await onDeleteType(item.id);
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onCreateType(newType);
    onNewTypeChange({ libelle: "", description: "" });
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingType) return;
    await onUpdateType(editingType);
    onEditingTypeChange(null);
  }

  return (
    <section className="panel">
      <h2>Gestion des types de produits</h2>
      <form className="stack-form" onSubmit={handleCreate}>
        <input
          required
          placeholder="Libelle du type"
          value={newType.libelle}
          onChange={(event) => onNewTypeChange({ ...newType, libelle: event.target.value })}
        />
        <textarea
          placeholder="Description produit"
          rows={3}
          value={newType.description}
          onChange={(event) => onNewTypeChange({ ...newType, description: event.target.value })}
        />
        <button type="submit">Creer le type</button>
      </form>

      {editingType && (
        <form className="stack-form edit-box" onSubmit={handleUpdate}>
          <h3>Edition en cours</h3>
          <input
            required
            value={editingType.libelle}
            onChange={(event) => onEditingTypeChange({ ...editingType, libelle: event.target.value })}
          />
          <textarea
            rows={3}
            value={editingType.description}
            onChange={(event) => onEditingTypeChange({ ...editingType, description: event.target.value })}
          />
          <div className="row-actions">
            <button type="submit">Enregistrer</button>
            <button type="button" className="ghost-button" onClick={() => onEditingTypeChange(null)}>
              Annuler
            </button>
          </div>
        </form>
      )}

      <ul className="list">
        {types.map((type) => (
          <li key={type.id}>
            <div>
              <strong>{type.libelle}</strong>
              <p>{type.description}</p>
            </div>
            <div className="row-actions">
              <button type="button" onClick={() => onEditingTypeChange(type)}>
                Modifier
              </button>
              <button type="button" className="danger" onClick={() => void handleDeleteType(type)}>
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

