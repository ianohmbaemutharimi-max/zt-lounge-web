import Image from "next/image";
import Link from "next/link";
import { MenuItem } from "@/data/restaurant-menu";

interface MenuItemCardProps {
  item: MenuItem;
  onClick: () => void;
}

export function MenuItemCard({ item, onClick }: MenuItemCardProps) {
  return (
    <div
      onClick={onClick}
      className="rounded-lg border border-border cursor-pointer hover:border-primary transition-colors"
    >
      <Image
        src={item.image}
        alt={item.name}
        width={400}
        height={400}
        className="rounded-t-lg h-48 object-cover"
      />
      <div className="p-4">
        <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
        <p className="text-primary text-sm mt-2">{item.price} KES</p>
      </div>
    </div>
  );
}