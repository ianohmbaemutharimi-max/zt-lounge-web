export type MenuItem = {
  id: string;
  name: string;
  category: "Starters" | "Main Course" | "Snacks" | "Drinks";
  price: number;
  image: string;
  description: string;
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "1",
    name: "Grilled Tilapia",
    category: "Main Course",
    price: 1200,
    image: "/menu/tilapia.jpg",
    description: "Fresh grilled tilapia with lemon and herbs",
  },
  {
    id: "2",
    name: "Beef Suya",
    category: "Snacks",
    price: 800,
    image: "/menu/suya.jpg",
    description: "Spiced grilled beef skewers",
  },
  {
    id: "3",
    name: "Chicken Stew",
    category: "Main Course",
    price: 1000,
    image: "/menu/stew.jpg",
    description: "Traditional chicken stew with vegetables",
  },
  {
    id: "4",
    name: "Fruit Juice",
    category: "Drinks",
    price: 500,
    image: "/menu/juice.jpg",
    description: "Fresh seasonal fruit juice",
  },
];

export const MENU_CATEGORIES = [
  "All",
  "Starters",
  "Main Course",
  "Snacks",
  "Drinks",
];