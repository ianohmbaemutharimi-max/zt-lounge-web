import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

export function TestimonialsSection({ heading = "Testimonials", body = "We appreciate your feedback. Please check our Google reviews for guest testimonials.", data, section }: BaseSectionProps & { section?: PageSection }) {
  // For inline scope_mode, data = { title, content }; for column scope_mode, data = testimonials rows
  if (data && heading === "Testimonials") {
    if (!Array.isArray(data)) {
      const d = data as { title?: string | null; content?: string | null };
      heading = d.title ?? heading;
      body = d.content ?? body;
    }
  }
  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 text-center tracking-tight">
          {heading}
        </h2>
        <p className="text-lg text-charcoal/80 mb-8 max-w-2xl mx-auto leading-relaxed text-center">
          {body}
        </p>
      </div>
    </section>
  );
}
