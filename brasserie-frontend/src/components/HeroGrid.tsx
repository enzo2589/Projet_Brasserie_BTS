type Card = { name: string; image: string };

type HeroGridProps = {
  cards: Card[];
};

export function HeroGrid({ cards }: HeroGridProps) {
  return (
    <section className="hero-grid">
      {cards.map((card) => (
        <article key={card.name}>
          <img src={card.image} alt={card.name} />
          <h3>{card.name}</h3>
        </article>
      ))}
    </section>
  );
}

