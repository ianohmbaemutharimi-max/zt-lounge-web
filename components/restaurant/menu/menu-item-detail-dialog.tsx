import Image from "next/image";
import Link from "next/link";
import { MenuItem } from "@/data/restaurant-menu";

interface MenuItemDetailDialogProps {
  isOpen: boolean;
  onClose: () => void;
  item: MenuItem | null;
  fromPreview: boolean;
}

export function MenuItemDetailDialog({
  isOpen,
  onClose,
  item,
  fromPreview,
}: MenuItemDetailDialogProps) {
  if (!item) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-z-10 z-50">
      <div className="relative top-20 w-full max-w-md mx-auto bg-white rounded-2xl p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
        >
          <svg
            className="w-5 h-5"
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

        <Image
          src={item.image}
          alt={item.name}
          width={400}
          height={400}
          className="rounded-t-lg h-64 object-cover mb-6"
        />

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
          <p className="text-primary text-sm mb-2">{item.price} KES</p>
          <p className="text-gray-600 mb-4">{item.description}</p>
          <p className="text-sm text-gray-500">Category: {item.category}</p>
        </div>
      </div>
    </div>
  );
}