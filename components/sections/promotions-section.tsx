import Image from "next/image";

interface Promotion {
  id: string;
  page_id: string;
  title: string | null;
  subtitle: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
}

interface PromotionsSectionProps {
  promotions: Promotion[];
}

export function PromotionsSection({ promotions }: PromotionsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {promotions.map((promotion) => {
            if (!promotion.is_active || !promotion.title) return null;

            return (
              <div key={promotion.id} className="border border-border p-8 hover:border-champagne transition-colors group">
                {promotion.title && (
                  <h4 className="text-lg font-serif font-semibold text-primary mb-4 group-hover:text-champagne transition-colors">
                    {promotion.title}
                  </h4>
                )}
                {promotion.subtitle && (
                  <p className="text-charcoal/90 text-sm leading-relaxed mb-6">
                    {promotion.subtitle}
                  </p>
                )}
                {(promotion.config?.imageSrc as string | undefined) && (
                  <div className="relative rounded-sm overflow-hidden border border-border/60">
                    <Image
                      src={promotion.config.imageSrc as string}
                      alt={promotion.config?.imageAlt as string ?? "Promotion image"}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover object-center"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}