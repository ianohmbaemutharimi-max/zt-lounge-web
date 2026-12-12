import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import type { CrossSellItem } from "@/types/content.types";

interface CrossSellSectionProps extends BaseSectionProps {
  items?: CrossSellItem[];
}

export function CrossSellSection({ items, data, section }: CrossSellSectionProps & { section?: PageSection }) {
  const resolvedItems = ((items?.length ?? 0) > 0 ? items : (Array.isArray(data) ? data : [])) ?? [];
  const activeItems = resolvedItems.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  const item = activeItems[0];

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground rounded-lg overflow-none" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
        {item.resolved_media_url ? (
          <Image src={item.resolved_media_url} alt={item.resolved_media_alt ?? item.alt_text ?? "Cross-sell"} width={200} height={120} className="w-48 h-32 md:w-64 md:h-40 object-cover rounded-lg" />
        ) : null}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
          {item.description && <p className="mb-4">{item.description}</p>}
          {item.href && (
            <a href={item.href} className="border border-current px-4 py-2 rounded hover:bg-current hover:text-primary transition-colors">
              Learn More
            </a>
          )}
        </div>
      </div>
    </section>
  );
}