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
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeCards.map((card) => (
            <div
              key={card.id}
              className="border border-border p-4 hover:border-champagne transition-colors"
            >
              <h3 className="text-lg font-medium text-primary mb-2">
                <a href={card.href} className="text-primary hover underline">
                  {card.name}
                </a>
              </h3>
              {card.media?.public_url && (
                <Image
                  src={card.media.public_url}
                  alt={card.media.alt_text ?? card.name}
                  width={400}
                  height={200}
                  className="mt-4 w-full h-48 object-cover rounded"
                />
              )}
              <p className="text-sm text-charcoal/80 mt-2 line-clamp-2">
                {card.description || ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}