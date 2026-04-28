export type Beer = {
  id: number;
  typeId: number;
  type: string;
  description: string;
  format: string;
  quantite: number;
};

export type TypeItem = {
  id: number;
  libelle: string;
  description: string;
};

export type FormatItem = {
  id: number;
  libelle: string;
};

export type TabKey = "stocks" | "types" | "formats";
