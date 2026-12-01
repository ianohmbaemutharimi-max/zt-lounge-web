import Image from "next/image";

interface GalleryItem {
  id: string;
  page_id: string;
  title: string | null;
  description: string | null;
  media_id: string | null;
  alt_text: string | null;
  display_order: number;
  is_active: boolean;
  resolved_media_url?: string | null;
  resolved_media_alt?: string | null;
}

interface GallerySectionProps {
  items: GalleryItem[];
}

export function GallerySection({ items }: GallerySectionProps) {
  const activeItems = items.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center tracking-tight">
          Gallery
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeItems.map((item) => (
            <div key={item.id} className="relative rounded-sm overflow-none shadow-sm aspect-[4/3] group">
              {item.resolved_media_url ? (
                <Image
                  src={item.resolved_media_url}
                  alt={item.resolved_media_alt ?? item.alt_text ?? "Gallery image"}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full bg-border flex items-center justify-center">
                  <span className="text-charcoal/60 text-sm">{item.title ?? "Image"}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}