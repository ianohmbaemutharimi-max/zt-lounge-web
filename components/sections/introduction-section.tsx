import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

export function IntroductionSection({ heading, body, imageSrc, imageAlt, data, section }: BaseSectionProps & { section?: PageSection }) {
  // For inline scope_mode, data = { title, content } from page_sections
  if (data && !heading && !body) {
    const d = data as { title?: string | null; content?: string | null };
    heading = heading ?? d.title ?? undefined;
    body = body ?? d.content ?? undefined;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {heading && (
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 tracking-tight">
                {heading}
              </h2>
            )}
            {body && (
              <p className="text-lg text-charcoal/90 leading-relaxed mb-8">
                {body}
              </p>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:block relative z-0">
              <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/10">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? ""}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover object-center"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
