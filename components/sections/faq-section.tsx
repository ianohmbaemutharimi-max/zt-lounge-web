import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import type { FAQ } from "@/types/content.types";

interface FaqSectionProps extends BaseSectionProps {
  items?: FAQ[];
}

export function FaqSection({ items, data, section }: FaqSectionProps & { section?: PageSection }) {
  const resolvedItems = ((items?.length ?? 0) > 0 ? items : (Array.isArray(data) ? data : [])) ?? [];
  const activeItems = resolvedItems.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    // Render a minimal placeholder so the section wrapper has non-zero height.
    // The section is registered as active in the DB; we just have no FAQ rows yet.
    return (
      <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0} aria-label="Frequently Asked Questions">
        <div className="max-w-7xl mx-auto px-4 text-center text-muted-foreground text-sm">
          No FAQs available at this time.
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {activeItems.map((item) => (
            <div key={item.id} className="border-b border-border pb-6 last:border-0 group">
              <h3 className="text-lg font-serif font-semibold text-primary mb-2 group-hover:text-champagne transition-colors">
                {item.question}
              </h3>
              <p className="text-charcoal/90">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}