interface TestimonialsSectionProps {
  heading?: string;
  body?: string;
}

export function TestimonialsSection({ heading = "Testimonials", body = "We appreciate your feedback. Please check our Google reviews for guest testimonials." }: TestimonialsSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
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
