"use client";

import { getMenuItems } from "@/lib/repositories/pages.repository";
import type { MenuItem } from "@/types/content.types";
import { MenuItemCard } from "./menu-item-card";
import { FullMenuDialog } from "./full-menu-dialog";
import { useState, useEffect } from "react";

interface MenuSystemProps {
  initialCategory?: string;
}

export function MenuSystem({ initialCategory = "All" }: MenuSystemProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [, setMenuIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [fromPreview, setFromPreview] = useState(false);

  useEffect(() => {
    // Fetch menu items from database
    ;(async () => {
      const items = await getMenuItems("7252fdaa-e6cb-4753-adc4-828178cba267");
      setMenuItems(items);
    })();
  }, []);

  const handleItemClick = (item: MenuItem, fromPreviewMode: boolean) => {
    setFromPreview(fromPreviewMode);
  };

  const handleDialogClose = () => {
    // If opened from the preview, close the full menu to return to the preview section
    // If opened from the full menu, keep the full menu open (detail closes, full menu stays)
    setMenuIsOpen(!fromPreview);
  };

  const featuredItems = menuItems.slice(0, 4);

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
        onClose={handleDialogClose}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  );
}
