import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

export interface Testimonial {
  id: string;
  author_name: string | null;
  author_title: string | null;
  rating: number | null;
  content: string | null;
  is_featured: boolean;
  media_url: string | null;
  media_alt: string | null;
}

export function TestimonialsSection({
  heading = "Testimonials",
  body = "We appreciate your feedback. Please check our Google reviews for guest testimonials.",
  data,
  section,
}: BaseSectionProps & { section?: PageSection }) {
  // For inline scope_mode, data = { title, content }; for column scope_mode, data = testimonials rows
  let resolvedTestimonials: Testimonial[] = [];

  if (data && Array.isArray(data)) {
    // Database-driven mode: render testimonial rows from the section data repository
    resolvedTestimonials = data
      .filter(
        (testimonial) =>
          testimonial.is_active && testimonial.approved && testimonial.content
      )
      .map((testimonial) => ({
        id: testimonial.id,
        author_name: testimonial.author_name,
        author_title: testimonial.author_title,
        rating: testimonial.rating,
        content: testimonial.content,
        is_featured: testimonial.is_featured,
        media_url:
          testimonial.media_id && testimonial.media_url
            ? testimonial.media_url
            : "",
        media_alt: testimonial.media_alt ?? "Guest testimonial",
      }));
  } else if (data && heading === "Testimonials") {
    // Inline scope_mode: data = { title, content }
    const d = data as { title?: string | null; content?: string | null };
    heading = d.title ?? heading;
    body = d.content ?? body;
  }

  return (
    <section
      className="py-24 md:py-40 lg:py-48 bg-background"
      data-section-id={section?.id ?? ""}
      data-section-type={section?.section_type ?? ""}
      data-display-order={section?.display_order ?? 0}
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="heading-lg font-bold text-primary mb-8 text-center tracking-tight anim-fade-up">
          {heading}
        </h2>

        {resolvedTestimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resolvedTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="border border-border p-6 hover:border-champagne transition-colors group relative overflow-hidden"
              >
                {testimonial.author_name && (
                  <h4 className="text-lg font-serif font-semibold text-primary mb-4">
                    {testimonial.author_name}
                  </h4>
                )}
                {testimonial.author_title && (
                  <p className="text-charcoal/90 text-sm leading-relaxed mb-4">
                    {testimonial.author_title}
                  </p>
                )}
                {testimonial.content && (
                  <p className="text-charcoal/90 text-sm leading-relaxed mb-6">
                    {testimonial.content}
                  </p>
                )}
                {testimonial.is_featured && (
                  <p className="text-champagne text-xs font-medium uppercase mb-4">
                    Featured
                  </p>
                )}
                {testimonial.rating !== null && (
                  <div className="flex items-center gap-2 text-charcoal/80 mb-4">
                    <span aria-label="rating">{testimonial.rating ?? 0}/5</span>
                    <div className="flex gap-1">
                      {Array.from(
                        { length: testimonial.rating ?? 0 },
                        (_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="lucide lucide-star"
                          >
                            <path
                              d="M12 2l3 5 5 14-5 8-3-5L12 2Z"
                            />
                          </svg>
                        )
                      )}
                    </div>
                  </div>
                )}
                {testimonial.media_url && (
                  <div className="relative aspect-[4/3] mb-4 overflow-hidden rounded-lg border border-border/60">
                    <img
                      src={testimonial.media_url}
                      alt={testimonial.media_alt ?? "Testimonial image"}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {resolvedTestimonials.length === 0 && (
          <p className="text-xl-body text-charcoal/80 mb-12 max-w-2xl mx-auto leading-relaxed text-center">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
