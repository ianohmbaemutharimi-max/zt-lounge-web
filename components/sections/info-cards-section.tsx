import Image from "next/image";
import { SharedContent } from "@/types/content.types";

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            if (!card.is_active || !card.title) return null;

            return (
              <div key={card.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
                <h4 className="text-xl font-semibold text-primary mb-2">{card.title}</h4>
                {card.content && (
                  <p className="text-text text-sm leading-relaxed">{card.content}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}