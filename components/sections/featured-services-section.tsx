interface ServiceCardProps {
  title: string;
  description: string;
}

interface FeaturedServicesSectionProps {
  heading?: string;
  body?: string;
  services: ServiceCardProps[];
}

export function FeaturedServicesSection({ heading, body, services }: FeaturedServicesSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {heading && (
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 text-center tracking-tight">
            {heading}
          </h2>
        )}
        {body && (
          <p className="text-lg text-charcoal/80 mb-12 max-w-2xl mx-auto leading-relaxed text-center">
            {body}
          </p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="border border-border p-8 hover:border-champagne transition-colors group">
              <h4 className="text-lg font-serif font-semibold text-primary mb-4 group-hover:text-champagne transition-colors">
                {service.title}
              </h4>
              <p className="text-charcoal/90 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
