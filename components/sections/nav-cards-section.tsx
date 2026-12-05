import Link from "next/link";
import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";

interface NavCard {
  id: string;
  page_id: string;
  name: string | null;
  slug: string | null;
  href: string | null;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
}

interface NavCardsSectionProps extends BaseSectionProps {
  cards?: NavCard[];
}

export function NavCardsSection({ cards, data }: NavCardsSectionProps) {
  const resolvedCards = ((cards?.length ?? 0) > 0 ? cards : (Array.isArray(data) ? data : [])) ?? [];
  const activeCards = resolvedCards.filter((card) => card.is_active && card.href);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activeCards.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeCards.map((card) => (
            <div key={card.id} className="border border-border p-8 hover:border-champagne transition-colors group">
              {card.media_id && card.alt_text ? (
                <div className="relative rounded-sm overflow-none shadow-sm mb-6">
                  <Image
                    src="/placeholder-nav-card.jpg"
                    alt={card.alt_text}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover object-center"
                  />
                </div>
              ) : (
                <div className="mb-6">
                  <h4 className="text-xl font-serif font-semibold text-primary mb-2">
                    {card.name}
                  </h4>
                </div>
              )}

              <div>
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-center bg-champagne text-champagne-foreground px-6 py-2.5 text-sm font-semibold tracking-wider hover:bg-champagne/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
                >
                  {card.name}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}