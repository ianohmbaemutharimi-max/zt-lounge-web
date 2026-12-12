import Image from "next/image";
import type { MenuItem } from "@/types/content.types";

interface MenuItemCardProps {
  item: MenuItem;
  onClick: () => void;
}

export function MenuItemCard({ item, onClick }: MenuItemCardProps) {
  const imageUrl = item.media?.public_url ?? undefined;

  return (
    <div
      onClick={onClick}
      className="rounded-lg border border-border cursor-pointer hover:border-primary transition-colors"
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={item.media?.alt_text ?? item.name}
          width={400}
          height={400}
          className="rounded-t-lg h-48 object-cover"
        />
      ) : (
        <div className="rounded-t-lg h-48 bg-border flex items-center justify-center">
          <span className="text-charcoal/60 text-sm">{item.name}</span>
        </div>
      )}
      <div className="p-4">
        <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
        {item.description && (
          <p className="text-charcoal/90 text-sm leading-relaxed mt-2">{item.description}</p>
        )}
        {item.price != null && (
          <p className="text-primary text-sm mt-2">{item.price} KES</p>
        )}
      </div>
    </div>
  );
}