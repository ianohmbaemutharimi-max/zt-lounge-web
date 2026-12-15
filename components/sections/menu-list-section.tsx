import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import type { MenuItem } from "@/types/content.types";

interface MenuListSectionProps extends BaseSectionProps {
  items?: MenuItem[];
}

export function MenuListSection({ items, data, section }: MenuListSectionProps & { section?: PageSection }) {
  // Resolve items: use explicit items prop if provided, otherwise fall back to data from database
  const resolvedItems = (items != null && items?.length > 0 ? items : ensureMenuItems(data)) ?? [];

  // Filter to active items only
  const activeItems = resolvedItems.filter((item) => item.is_active);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeItems.map((item) => (
            <div key={item.id} className="border border-border p-8 hover:border-champagne transition-colors group">
              {item.media_id ? (
                <div className="relative rounded-sm overflow-none shadow-sm mb-6">
                  <Image
                    src={item.media_id?.startsWith("http") ? item.media_id : `/api/menu-image/${item.id}`}
                    alt={item.name ?? "Menu item"}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover object-center"
                  />
                </div>
              ) : (
                <div className="mb-6">
                  <h4 className="text-xl font-serif font-semibold text-primary mb-2">
                    {item.name}
                  </h4>
                </div>
              )}

              {item.description && (
                <p className="text-charcoal/90 text-sm leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Ensures menu items data is properly extracted from various sources */
function ensureMenuItems(data: unknown): MenuItem[] {
  // If data is already an array of MenuItem, return it
  if (Array.isArray(data)) {
    const items = data.filter((item): item is MenuItem => item && typeof item === "object" && "is_active" in item);
    return items.length > 0 ? items : [];
  }

  // If data is null/undefined, return empty array
  return [];
}