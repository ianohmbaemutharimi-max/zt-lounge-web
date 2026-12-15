import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import type { RoomLayout } from "@/types/content.types";

interface RoomsSectionProps extends BaseSectionProps {
  items?: RoomLayout[];
}

export function RoomsSection({ items, data, section }: RoomsSectionProps & { section?: PageSection }) {
  const resolvedItems = ((items?.length ?? 0) > 0 ? items : (Array.isArray(data) ? data : [])) ?? [];
  const activeItems = resolvedItems.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-40 lg:py-48 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="heading-lg font-bold text-primary mb-12 text-center">Room Layouts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {activeItems.map((item) => (
            <div key={item.id} className="border border-border p-8 hover:border-champagne transition-colors group relative overflow-hidden">
              <h3 className="text-lg font-serif font-semibold text-primary mb-2 group-hover:text-champagne transition-colors">{item.layout_name}</h3>
              {item.capacity_min !== null && item.capacity_max !== null && (
                <p className="text-charcoal/90 text-sm leading-relaxed mb-2">Capacity: {item.capacity_min} - {item.capacity_max} guests</p>
              )}
              {item.description && (
                <p className="text-charcoal/90 text-sm leading-relaxed mb-6">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}