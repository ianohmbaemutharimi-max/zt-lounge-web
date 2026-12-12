
import type { BaseSectionProps } from "@/types/content.types";

interface ServiceCardProps {
  title: string;
  description: string;
}

interface ExperienceCardsSectionProps extends BaseSectionProps {
  cards?: ServiceCardProps[];
}

export function ExperienceCardsSection({ cards, data }: ExperienceCardsSectionProps) {
  const resolvedCards = ((cards?.length ?? 0) > 0 ? cards : (Array.isArray(data) ? data : [])) ?? [];
  
  // WI-5: Return null for empty data instead of showing empty grid
  if (resolvedCards.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resolvedCards.map((card, index) => (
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