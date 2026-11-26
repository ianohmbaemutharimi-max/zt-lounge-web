import Link from "next/link";

interface MenuCategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export function MenuCategoryFilter({
  activeCategory,
  onCategoryChange,
  categories,
}: MenuCategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
            activeCategory === category
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-primary/10"}
          }>
            {category}
          </button>
        ))}
    </div>
  );
}