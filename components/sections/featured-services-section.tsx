import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

interface ServiceCardProps {
  title: string;
  description: string;
}

interface FeaturedServicesSectionProps extends BaseSectionProps {
  services?: ServiceCardProps[];
}

export function FeaturedServicesSection({ heading, body, services, data, section }: FeaturedServicesSectionProps & { section?: PageSection }) {
  const resolvedServices = ((services?.length ?? 0) > 0 ? services : (Array.isArray(data) ? data : [])) ?? [];
  
  // WI-5: Return null for empty data instead of showing empty grid
  if (resolvedServices.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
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
          {resolvedServices.map((service, index) => (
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
