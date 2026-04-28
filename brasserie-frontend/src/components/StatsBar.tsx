type StatsBarProps = {
  beersCount: number;
  totalStock: number;
  typesCount: number;
  formatsCount: number;
};

export function StatsBar({ beersCount, totalStock, typesCount, formatsCount }: StatsBarProps) {
  return (
    <section className="stats">
      <p>
        <strong>{beersCount}</strong> lignes de stock
      </p>
      <p>
        <strong>{totalStock}</strong> unites en reserve
      </p>
      <p>
        <strong>{typesCount}</strong> types de produits
      </p>
      <p>
        <strong>{formatsCount}</strong> formats disponibles
      </p>
    </section>
  );
}

