import Image from "next/image";
import { SharedContent } from "@/types/content.types";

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

interface MenuListSectionProps {
  items: MenuItem[];
}

export function MenuListSection({ items }: MenuListSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            if (!item.is_active) return null;

            return (
              <div key={item.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
                {item.media_id && item.alt_text ? (
                  <div className="rounded-lg overflow-none shadow-md mb-4">
                    <Image
                      src="/placeholder-menu-item.jpg"
                      alt={item.alt_text}
                      width={400}
                      height={300}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                ) : (
                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-primary mb-2">
                      {item.name}
                    </h4>
                  </div>
                )}

                {item.description && (
                  <p className="text-text text-sm leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}