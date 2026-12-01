interface RoomLayout {
  id: string;
  page_id: string;
  layout_name: string;
  capacity_min: number | null;
  capacity_max: number | null;
  description: string | null;
  icon_class: string | null;
  display_order: number;
  is_active: boolean;
}

interface RoomsSectionProps {
  items: RoomLayout[];
}

export function RoomsSection({ items }: RoomsSectionProps) {
  const activeItems = items.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Room Layouts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeItems.map((item) => (
            <div key={item.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold text-primary mb-2">{item.layout_name}</h3>
              {item.capacity_min !== null && item.capacity_max !== null && (
                <p className="text-text mb-2">Capacity: {item.capacity_min} - {item.capacity_max} guests</p>
              )}
              {item.description && (
                <p className="text-text text-sm leading-relaxed">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}