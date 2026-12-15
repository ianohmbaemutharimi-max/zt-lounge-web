
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import Image from "next/image";

interface InfoCard {
  id: string;
  page_id: string;
  title: string | null;
  content: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
  media_id: string | null;
  media?: {
    public_url: string | null;
    alt_text: string | null;
  } | null;
  image_url: string | null;
}

interface InfoCardsSectionProps extends BaseSectionProps {
  cards?: InfoCard[];
  section?: PageSection;
}

export function InfoCardsSection({ cards, data, section }: InfoCardsSectionProps) {
  const resolvedCards = ((cards?.length ?? 0) > 0 ? cards : (Array.isArray(data) ? data : [])) ?? [];
  const activeCards = resolvedCards.filter((card) => card.is_active && card.title);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activeCards.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {activeCards.map((card) => (
            <div key={card.id} className="border border-border p-8 hover:border-champagne transition-colors group relative overflow-hidden">
              {card.media?.public_url && (
                <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-lg border border-border/60">
                  <Image
                    src={card.media.public_url}
                    alt={card.media.alt_text ?? card.title ?? "Info card image"}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <h4 className="text-lg font-serif font-semibold text-primary mb-4 group-hover:text-champagne transition-colors">
                {card.title}
              </h4>
              {card.content && (
                <p className="text-charcoal/90 text-sm leading-relaxed mb-6">{card.content}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}