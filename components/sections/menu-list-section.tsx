import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";

interface MenuItem {
  id: string;
  page_id: string;
  category_id: string | null;
  service_card_type_id: string;
  name: string;
  description: string | null;
  tag: string | null;
  icon: string | null;
  href: string;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
}

interface MenuListSectionProps extends BaseSectionProps {
  items?: MenuItem[];
}

export function MenuListSection({ items, data }: MenuListSectionProps) {
  const resolvedItems = ((items?.length ?? 0) > 0 ? items : (Array.isArray(data) ? data : [])) ?? [];
  const activeItems = resolvedItems.filter((item) => item.is_active);

  // WI-5: Return null for empty data instead of showing empty grid
  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeItems.map((item) => (
            <div key={item.id} className="border border-border p-8 hover:border-champagne transition-colors group">
              {item.media_id && item.alt_text ? (
                <div className="relative rounded-sm overflow-none shadow-sm mb-6">
                  <Image
                    src="/placeholder-menu-item.jpg"
                    alt={item.alt_text}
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