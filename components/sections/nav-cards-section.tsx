import Link from "next/link";
import Image from "next/image";
import { SharedContent } from "@/types/content.types";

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

interface NavCardsSectionProps {
  cards: NavCard[];
}

export function NavCardsSection({ cards }: NavCardsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            if (!card.is_active || !card.href) return null;

            return (
              <div key={card.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
                {card.media_id && card.alt_text ? (
                  <div className="rounded-lg overflow-none shadow-md mb-4">
                    <Image
                      src="/placeholder-nav-card.jpg"
                      alt={card.alt_text}
                      width={400}
                      height={200}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                ) : (
                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-primary mb-2">
                      {card.name}
                    </h4>
                  </div>
                )}

                <div>
                  <Link
                    href={card.href}
                    className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                  >
                    {card.name}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}