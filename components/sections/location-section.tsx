import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

interface LocationData {
  id: string;
  business_name: string | null;
  address: string | null;
  address_line: string | null;
  city: string | null;
  country: string | null;
  phone: string | null;
  email: string | null;
  google_maps_url: string | null;
  opening_hours: Record<string, string> | null;
  latitude: number | null;
  longitude: number | null;
}

interface LocationSectionProps extends BaseSectionProps {
  sectionData?: LocationData[] | null;
}

export function LocationSection({ data, sectionData, section }: LocationSectionProps & { section?: PageSection }) {
  const dataArray = Array.isArray(data) ? (data as LocationData[]) : (sectionData ?? []);
  const location = dataArray[0] ?? null;

  // WI-5: Return null for empty data instead of showing shell message
  if (!location) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-8 text-center tracking-tight">
          Location &amp; Map
        </h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-serif font-semibold text-primary mb-4">
              {location.business_name ?? "ZT Lounge"}
            </h3>
            <p className="text-charcoal/90 mb-4">{location.address_line ?? location.address ?? ""}</p>
            {location.city && location.country && (
              <p className="text-charcoal/90 mb-4">
                {location.city}, {location.country}
              </p>
            )}
            {location.phone && (
              <p className="text-charcoal/90 mb-4">
                <a href={`tel:${location.phone}`} className="text-primary font-medium hover:text-champagne transition-colors underline underline-offset-4">
                  {location.phone}
                </a>
              </p>
            )}
            {location.email && (
              <p className="text-charcoal/90 mb-4">
                <a href={`mailto:${location.email}`} className="text-primary font-medium hover:text-champagne transition-colors underline underline-offset-4">
                  {location.email}
                </a>
              </p>
            )}
            {location.google_maps_url && (
              <a
                href={location.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:text-champagne transition-colors underline underline-offset-4"
              >
                View on Map
              </a>
            )}
          </div>
          <div>
            <h3 className="text-lg font-serif font-semibold text-primary mb-4">
              Opening Hours
            </h3>
            {location.opening_hours ? (
              <ul className="space-y-2 text-charcoal/90">
                {Object.entries(location.opening_hours).map(([day, hours]) => (
                  <li key={day} className="flex justify-between">
                    <span>{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                    <span>{hours}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-charcoal/60">Hours not available</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}