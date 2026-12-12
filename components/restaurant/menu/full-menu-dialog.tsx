import { useState, useEffect } from "react";

import type { MenuItem } from "@/types/content.types";
import { getMenuItems } from "@/lib/repositories/pages.repository";
import { MenuCategoryFilter } from "./menu-category-filter";
import { MenuItemCard } from "./menu-item-card";

interface FullMenuDialogProps {
  onClose: () => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onItemSelect?: (item: MenuItem) => void;
}

export function FullMenuDialog({
  onClose,
  selectedCategory,
  onCategoryChange,
  onItemSelect,
}: FullMenuDialogProps) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    ;(async () => {
      const items = await getMenuItems("7252fdaa-e6cb-4753-adc4-828178cba267");
      setMenuItems(items);
    })();
  }, []);

  const filteredItems = menuItems.filter(
    (item) => selectedCategory === "All" || item.category_id === selectedCategory
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50">
      <div className="relative top-20 w-full max-w-2xl mx-auto bg-white rounded-2xl p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h3 className="text-xl font-bold text-gray-900 mb-4">Full Menu</h3>

        <MenuCategoryFilter
          activeCategory={selectedCategory}
          onCategoryChange={onCategoryChange}
          categories={["All", "Starters", "Main Course", "Snacks", "Drinks"]}
        />

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onClick={() => onItemSelect?.(item)}
            />
          ))}
          {filteredItems.length === 0 && (
            <p className="text-center text-gray-500 mt-4">No items in this category</p>
          )}
        </div>
      </div>
    </div>
  );
}