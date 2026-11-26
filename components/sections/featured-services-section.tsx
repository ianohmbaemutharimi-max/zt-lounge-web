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
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-4">
        {heading && (
          <h3 className="text-3xl font-bold text-primary mb-6">{heading}</h3>
        )}
        {body && (
          <p className="text-lg text-text mb-10">{body}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="rounded-lg border border-border p-6">
              <h4 className="text-xl font-semibold text-primary mb-2">{service.title}</h4>
              <p className="text-text text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
