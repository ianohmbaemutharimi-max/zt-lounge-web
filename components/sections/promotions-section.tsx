import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

interface Promotion {
  id: string;
  page_id: string;
  title: string | null;
  subtitle: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
  media_id: string | null;
  media?: {
    public_url: string | null;
    alt_text: string | null;
  } | null;
  resolved_media_url?: string | null;
  resolved_media_alt?: string | null;
}

interface PromotionsSectionProps extends BaseSectionProps {
  promotions?: Promotion[];
}

export function PromotionsSection({ promotions, data, section }: PromotionsSectionProps & { section?: PageSection }) {
  const resolvedPromotions = ((promotions?.length ?? 0) > 0 ? promotions : (Array.isArray(data) ? data : [])) ?? [];
  const activePromotions = resolvedPromotions.filter((promotion) => promotion.is_active && promotion.title);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activePromotions.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activePromotions.map((promotion) => (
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
              {promotion.resolved_media_url || promotion.media?.public_url && (
                <div className="relative rounded-sm overflow-hidden border border-border/60">
                  <Image
                    src={promotion.resolved_media_url ?? promotion.media?.public_url ?? ""}
                    alt={promotion.resolved_media_alt ?? promotion.media?.alt_text ?? "Promotion image"}
                    width={600}
                    height={400}
                    className="w-full h-48 object-cover object-center"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}