"use client";

import { useState } from "react";
import Link from "next/link";
import { NavCard } from "@/types/content.types";
import { mapLegacyHref } from "@/lib/utils/route-mapping";
import { Button } from "@/components/ui/button";

interface MobileNavigationProps {
  items: NavCard[];
  className?: string;
}

export function MobileNavigation({ items, className }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        className={className}
      >
        {isOpen ? "Close" : "Menu"}
      </Button>

      <nav
        id="mobile-navigation-menu"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="fixed inset-0 z-50 flex flex-col bg-background p-6"
      >
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-foreground hover:text-accent"
          aria-label="Close menu"
        >
          ✕
        </button>
        <ul className="mt-12 space-y-4">
          {items.map((item) => (
            <li key={item.id}>
              <Link
                href={mapLegacyHref(item.href)}
                onClick={() => setIsOpen(false)}
                className="block text-lg font-medium text-foreground hover:text-accent transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}