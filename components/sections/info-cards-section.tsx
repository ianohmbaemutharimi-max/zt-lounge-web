

interface InfoCard {
  id: string;
  page_id: string;
  title: string | null;
  content: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
}

interface InfoCardsSectionProps {
  cards: InfoCard[];
}

export function InfoCardsSection({ cards }: InfoCardsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => {
            if (!card.is_active || !card.title) return null;

            return (
              <div key={card.id} className="border border-border p-8 hover:border-champagne transition-colors group">
                <h4 className="text-lg font-serif font-semibold text-primary mb-4 group-hover:text-champagne transition-colors">
                  {card.title}
                </h4>
                {card.content && (
                  <p className="text-charcoal/90 text-sm leading-relaxed">{card.content}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}