"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavTreeItem } from "@/types/content.types";
import { cn } from "@/utils";
import { ChevronRight, ChevronDown } from "lucide-react";

interface MobileNavigationProps {
  navTree: NavTreeItem[];
  onClose?: () => void;
}

export function MobileNavigation({ navTree, onClose }: MobileNavigationProps) {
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

  // Top level navigation items (not in groups)
  const topLevelItems = navTree.filter((item) => !item.navGroup);

  return (
    <nav className="flex flex-col gap-1 py-2 overflow-y-auto" aria-label="Mobile navigation">
      {/* Top level navigation items */}
      {topLevelItems.map((item) => {
        const active = isActive(item.routePath);
        const hasChildren = item.children.length > 0;

        return (
          <div key={item.routePath} className="group">
            <Link
              href={item.routePath}
              onClick={onClose}
              className={cn(
                "flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors duration-200",
                active
                  ? "text-champagne bg-accent/10"
                  : "text-foreground/70 hover:text-champagne hover:bg-accent/5"
              )}
              aria-current={active ? "page" : undefined}
            >
              <span className="flex items-center gap-3">
                {item.label}
                {hasChildren && (
                  <ChevronRight size={16} className="text-foreground/40 group-hover:text-champagne transition-colors" />
                )}
              </span>
            </Link>

            {/* Children dropdown */}
            {hasChildren && (
              <div className="ml-4 mt-1 space-y-1">
                {item.children.map((child) => {
                  const childActive = isActive(child.routePath);
                  return (
                    <Link
                      key={child.routePath}
                      href={child.routePath}
                      onClick={onClose}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors duration-200",
                        childActive
                          ? "text-champagne bg-accent/10"
                          : "text-foreground/60 hover:text-champagne hover:bg-accent/5"
                      )}
                      aria-current={childActive ? "page" : undefined}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Navigation groups */}
      {Object.entries(groupedItems).map(([groupName, groupItems]) => (
        <div key={groupName} className="group">
          <div className="flex items-center justify-between px-4 py-3 text-sm font-medium text-foreground/70 hover:text-champagne transition-colors duration-200">
            <span>{groupName}</span>
            <ChevronDown size={16} className="text-foreground/40 group-hover:text-champagne transition-transform duration-200 group-hover:rotate-180" />
          </div>

          {/* Group items */}
          <div className="ml-4 mt-1 space-y-1">
            {groupItems.map((item) => {
              const active = isActive(item.routePath);
              return (
                <Link
                  key={item.routePath}
                  href={item.routePath}
                  onClick={onClose}
                  className={cn(
                    "block px-4 py-2 text-sm transition-colors duration-200",
                    active
                      ? "text-champagne bg-accent/10"
                      : "text-foreground/60 hover:text-champagne hover:bg-accent/5"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
