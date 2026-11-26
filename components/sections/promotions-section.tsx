import Image from "next/image";
import { SharedContent } from "@/types/content.types";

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions.map((promotion) => {
            if (!promotion.is_active || !promotion.title) return null;

            return (
              <div key={promotion.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
                {promotion.title && (
                  <h4 className="text-xl font-semibold text-primary mb-2">
                    {promotion.title}
                  </h4>
                )}
                {promotion.subtitle && (
                  <p className="text-text text-sm leading-relaxed">
                    {promotion.subtitle}
                  </p>
                )}
                {promotion.config?.imageSrc && (
                  <div className="rounded-lg overflow-none shadow-md mt-4">
                    <Image
                      src={promotion.config.imageSrc}
                      alt={promotion.config?.imageAlt ?? "Promotion image"}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover"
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