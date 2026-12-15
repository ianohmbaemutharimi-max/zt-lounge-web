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
    <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div className="max-w-lg">
            {heading && (
              <h2 className="heading-lg font-bold text-primary mb-8 tracking-tight anim-fade-up">
                {heading}
              </h2>
            )}
            {body && (
              <p className="text-xl-body text-charcoal/90 leading-relaxed mb-10 anim-fade-up delay-100">
                {body}
              </p>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:block relative z-0">
              <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/10 img-zoom group">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? ""}
                  width={700}
                  height={500}
                  className="w-full h-[500px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
