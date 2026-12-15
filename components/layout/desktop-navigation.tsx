"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavTreeItem } from "@/types/content.types";
import { cn } from "@/utils";

interface DesktopNavigationProps {
  navTree: NavTreeItem[];
  className?: string;
}

export function DesktopNavigation({ navTree, className }: DesktopNavigationProps) {
  const pathname = usePathname();

  const isActive = (routePath: string): boolean => {
    if (!routePath) return false;
    if (routePath === "/") return pathname === "/";
    return pathname === routePath || pathname.startsWith(`${routePath}/`);
  };

  // Group items by navGroup
  const groupedItems = navTree.reduce<Record<string, NavTreeItem[]>>((acc, item) => {
    if (item.navGroup) {
      if (!acc[item.navGroup]) acc[item.navGroup] = [];
      acc[item.navGroup].push(item);
    }
    return acc;
  }, {});

  return (
    <nav aria-label="Main navigation" className={className}>
      <ul className="flex items-center space-x-8">
        {/* Top level navigation items */}
        {navTree
          .filter((item) => !item.navGroup)
          .map((item) => {
            const active = isActive(item.routePath);

            return (
              <li key={item.routePath} className="relative group">
                <Link
                  href={item.routePath}
                  className={cn(
                    "relative px-4 py-2 caption transition-colors duration-200 hover:text-champagne",
                    active ? "text-champagne" : "text-foreground/70"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-[2px] bg-champagne",
                      "transition-transform duration-300 origin-left",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
                {item.children.length > 0 && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <ul className="py-2">
                      {item.children.map((child) => {
                        const childActive = isActive(child.routePath);
                        return (
                          <li key={child.routePath}>
                            <Link
                              href={child.routePath}
                              className={cn(
                                "block px-4 py-2 text-sm transition-colors",
                                childActive
                                  ? "text-champagne bg-accent/20"
                                  : "text-foreground/70 hover:text-champagne hover:bg-accent/10"
                              )}
                              aria-current={childActive ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}

        {/* Navigation groups */}
        {Object.entries(groupedItems).map(([groupName, groupItems]) => (
          <li key={groupName} className="group relative">
            <button
              className={cn(
                "flex items-center gap-1 text-sm font-medium text-foreground/70 hover:text-champagne transition-all duration-200 pb-1 px-1",
                "group-hover:text-champagne"
              )}
              aria-haspopup="true"
              aria-expanded={false}
            >
              {groupName}
              <svg className="ml-1 w-4 h-4 inline-block transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown menu */}
            <div className="absolute top-full left-0 mt-1 w-48 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <ul className="py-2">
                {groupItems.map((item: NavTreeItem) => {
                  const active = isActive(item.routePath);
                  return (
                    <li key={item.routePath}>
                      <Link
                        href={item.routePath}
                        className={cn(
                          "block px-4 py-2 text-sm transition-colors",
                          active
                            ? "text-champagne bg-accent/20"
                            : "text-foreground/70 hover:text-champagne hover:bg-accent/10"
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  );
}