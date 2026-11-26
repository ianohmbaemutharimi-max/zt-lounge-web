"use client";

import Image from "next/image";
import Link from "next/link";
import { MenuItem, MENU_ITEMS, MENU_CATEGORIES } from "@/data/restaurant-menu";
import { MenuItemCard } from "./menu-item-card";
import { FullMenuDialog } from "./full-menu-dialog";
import { MenuCategoryFilter } from "./menu-category-filter";
import { MenuItemDetailDialog } from "./menu-item-detail-dialog";
import { useState } from "react";

interface MenuSystemProps {
  initialCategory?: string;
}

export function MenuSystem({ initialCategory = "All" }: MenuSystemProps) {
  const [menuIsOpen, setMenuIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const [fromPreview, setFromPreview] = useState(false);

  const handleItemClick = (item: MenuItem, fromPreviewMode: boolean) => {
    setDetailItem(item);
    setFromPreview(fromPreviewMode);
  };

  const handleDialogClose = () => {
    setDetailItem(null);
    // If opened from the preview, close the full menu to return to the preview section
    // If opened from the full menu, keep the full menu open (detail closes, full menu stays)
    setMenuIsOpen(!fromPreview);
  };

  // Preview: first 4 items as featured
  const featuredItems = MENU_ITEMS.slice(0, 4);

  return (
    <div>
      {/* Menu Preview - 4 featured items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {featuredItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            onClick={() => handleItemClick(item, true)}
          />
        ))}
      </div>

      {/* View Full Menu button */}
      <button
        onClick={() => setMenuIsOpen(true)}
        className="mt-4 rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
      >
        View Full Menu
      </button>

      {/* Full Menu Dialog */}
      <FullMenuDialog
        isOpen={menuIsOpen}
        onClose={handleDialogClose}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Menu Item Detail Dialog */}
      <MenuItemDetailDialog
        isOpen={!!detailItem}
        onClose={handleDialogClose}
        item={detailItem}
        fromPreview={fromPreview}
      />
    </div>
  );
}