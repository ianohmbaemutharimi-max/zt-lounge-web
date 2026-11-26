import Link from "next/link";
import { NavCard } from "@/types/content.types";
import { mapLegacyHref } from "@/lib/repositories/shared-content.repository";

interface DesktopNavigationProps {
  items: NavCard[];
  className?: string;
}

export function DesktopNavigation({ items, className }: DesktopNavigationProps) {
  return (
    <nav className={className} aria-label="Main navigation">
      <ul className="flex items-center gap-6">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={mapLegacyHref(item.href)}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              aria-current={item.featured ? "page" : undefined}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}