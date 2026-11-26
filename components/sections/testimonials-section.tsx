interface TestimonialsSectionProps {
  heading?: string;
  body?: string;
}

export function TestimonialsSection({ heading = "Testimonials", body = "We appreciate your feedback. Please check our Google reviews for guest testimonials." }: TestimonialsSectionProps) {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4">
        <h3 className="text-3xl font-bold text-primary mb-6">{heading}</h3>
        <p className="text-lg text-text mb-8">{body}</p>
      </div>
    </section>
  );
}
