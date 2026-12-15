import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import Image from "next/image";

interface NavCard {
  id: string;
  page_id: string;
  name: string;
  slug: string;
  href: string;
  media_id: string | null;
  image_url: string | null;
  media?: {
    public_url: string | null;
    alt_text: string | null;
  } | null;
  display_order: number;
  is_active: boolean;
}

interface NavCardsSectionProps extends BaseSectionProps {
  cards?: NavCard[];
}

export function NavCardsSection({ cards, data, section }: NavCardsSectionProps & { section?: PageSection }) {
  const resolvedCards = ((cards?.length ?? 0) > 0 ? cards : (Array.isArray(data) ? data : [])) ?? [];

  // WI-5: Filter to active cards only
  const activeCards = resolvedCards.filter((card) => card.is_active);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activeCards.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {activeCards.map((card) => (
            <div
              key={card.id}
              className="border border-border p-8 hover:border-champagne transition-colors group relative overflow-hidden"
            >
              <a href={card.href} className="block">
                <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-lg border border-border/60 group-hover:border-champagne transition-colors">
                  {card.media?.public_url && (
                    <Image
                      src={card.media.public_url}
                      alt={card.media.alt_text ?? card.name}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <h3 className="text-lg font-serif font-semibold text-primary mb-3 group-hover:text-champagne transition-colors">
                  {card.name}
                </h3>
                {card.description && (
                  <p className="text-charcoal/80 text-sm leading-relaxed line-clamp-2 mb-6">
                    {card.description}
                  </p>
                )}
                <span className="text-xs font-semibold tracking-widest text-champagne uppercase">
                  Explore
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}