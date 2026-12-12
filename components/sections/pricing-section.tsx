import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

interface PricingItem {
  id: string;
  page_id: string;
  name: string;
  description: string | null;
  price: number | string | null;
  display_order: number;
  is_active: boolean;
  media_id: string | null;
  alt_text: string | null;
  resolved_media_url?: string | null;
  resolved_media_alt?: string | null;
}

interface PricingSectionProps extends BaseSectionProps {
  items?: PricingItem[];
}

export function PricingSection({ items, data, section }: PricingSectionProps & { section?: PageSection }) {
  const resolvedItems = ((items?.length ?? 0) > 0 ? items : (Array.isArray(data) ? data : [])) ?? [];
  const activeItems = resolvedItems.filter((i) => i.is_active);

  // WI-5: Return null for empty data instead of showing shell message
  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Pricing Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeItems.map((item) => (
            <div key={item.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
              {item.resolved_media_url && item.alt_text ? (
                <div className="rounded-lg overflow-none shadow-md mb-4">
                  <Image src={item.resolved_media_url} alt={item.resolved_media_alt ?? item.alt_text ?? "Package"} width={300} height={200} className="w-full h-48 object-cover" />
                </div>
              ) : null}
              <h3 className="text-xl font-semibold text-primary mb-2">{item.name}</h3>
              {item.price !== null && item.price !== undefined && (
                <p className="text-2xl font-bold text-foreground mb-2">KES {item.price}</p>
              )}
              {item.description && (
                <p className="text-text text-sm leading-relaxed">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}