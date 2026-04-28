import type { FormEvent } from "react";
import type { FormatItem } from "../../domain/types";

type FormatsTabProps = {
  formats: FormatItem[];
  newFormat: string;
  editingFormat: FormatItem | null;
  onNewFormatChange: (value: string) => void;
  onEditingFormatChange: (value: FormatItem | null) => void;
  onCreateFormat: (payload: { libelle: string }) => Promise<void>;
  onUpdateFormat: (payload: FormatItem) => Promise<void>;
  onDeleteFormat: (id: number) => Promise<void>;
};

export function FormatsTab({
  formats,
  newFormat,
  editingFormat,
  onNewFormatChange,
  onEditingFormatChange,
  onCreateFormat,
  onUpdateFormat,
  onDeleteFormat,
}: FormatsTabProps) {
  async function handleDeleteFormat(item: FormatItem) {
    const confirmed = window.confirm(
      `Confirmer la suppression du format "${item.libelle}" ?`,
    );
    if (!confirmed) return;
    await onDeleteFormat(item.id);
  }

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onCreateFormat({ libelle: newFormat });
    onNewFormatChange("");
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editingFormat) return;
    await onUpdateFormat(editingFormat);
    onEditingFormatChange(null);
  }

  return (
    <section className="panel">
      <h2>Gestion des formats produits</h2>
      <form className="inline-form" onSubmit={handleCreate}>
        <input
          required
          placeholder="Nouveau format"
          value={newFormat}
          onChange={(event) => onNewFormatChange(event.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      {editingFormat && (
        <form className="inline-form edit-box" onSubmit={handleUpdate}>
          <input
            required
            value={editingFormat.libelle}
            onChange={(event) => onEditingFormatChange({ ...editingFormat, libelle: event.target.value })}
          />
          <button type="submit">Enregistrer</button>
          <button type="button" className="ghost-button" onClick={() => onEditingFormatChange(null)}>
            Annuler
          </button>
        </form>
      )}

      <ul className="list compact">
        {formats.map((format) => (
          <li key={format.id}>
            <strong>{format.libelle}</strong>
            <div className="row-actions">
              <button type="button" onClick={() => onEditingFormatChange(format)}>
                Modifier
              </button>
              <button type="button" className="danger" onClick={() => void handleDeleteFormat(format)}>
                Supprimer
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

