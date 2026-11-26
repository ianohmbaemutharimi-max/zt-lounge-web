import { SharedContent } from "@/types/content.types";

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div key={index} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
              <h4 className="text-xl font-semibold text-primary mb-2">{card.title}</h4>
              <p className="text-text text-sm leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}