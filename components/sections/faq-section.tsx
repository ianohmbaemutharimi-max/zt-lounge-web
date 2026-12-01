interface FaqItem {
  id: string;
  page_id: string;
  question: string;
  answer: string;
  display_order: number;
  is_active: boolean;
}

interface FaqSectionProps {
  items: FaqItem[];
}

export function FaqSection({ items }: FaqSectionProps) {
  const activeItems = items.filter((i) => i.is_active);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center tracking-tight">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {activeItems.map((item) => (
            <div key={item.id} className="border-b border-border pb-6 last:border-0 group">
              <h3 className="text-lg font-serif font-semibold text-primary mb-2 group-hover:text-champagne transition-colors">
                {item.question}
              </h3>
              <p className="text-charcoal/90">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}