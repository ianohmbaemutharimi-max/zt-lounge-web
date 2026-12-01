import Image from "next/image";

interface CrossSellItem {
  id: string;
  source_page_id: string;
  target_page_id: string;
  title: string;
  description: string | null;
  href: string | null;
  media_id: string | null;
  alt_text: string | null;
  display_order: number;
  is_active: boolean;
  resolved_media_url?: string | null;
  resolved_media_alt?: string | null;
}

interface CrossSellSectionProps {
  items: CrossSellItem[];
}

export function CrossSellSection({ items }: CrossSellSectionProps) {
  const activeItems = items.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  const item = activeItems[0];

  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground rounded-lg overflow-none">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8 items-center">
        {item.resolved_media_url ? (
          <Image src={item.resolved_media_url} alt={item.resolved_media_alt ?? item.alt_text ?? "Cross-sell"} width={200} height={120} className="w-48 h-32 md:w-64 md:h-40 object-cover rounded-lg" />
        ) : null}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
          {item.description && <p className="mb-4">{item.description}</p>}
          {item.href && (
            <a href={item.href} className="border border-current px-4 py-2 rounded hover:bg-current hover:text-primary transition-colors">
              Learn More
            </a>
          )}
        </div>
      </div>
    </section>
  );
}