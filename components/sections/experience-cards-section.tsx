

interface ServiceCardProps {
  title: string;
  description: string;
}

interface ExperienceCardsSectionProps {
  cards: ServiceCardProps[];
}

export function ExperienceCardsSection({ cards }: ExperienceCardsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div key={index} className="border border-border p-8 hover:border-champagne transition-colors group">
              <h4 className="text-xl font-serif font-semibold text-primary mb-4 group-hover:text-champagne transition-colors">
                {card.title}
              </h4>
              <p className="text-charcoal/90 text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}