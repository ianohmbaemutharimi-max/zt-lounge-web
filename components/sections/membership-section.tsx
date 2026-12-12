import type { MembershipPlan } from "@/types/content.types";
import type { BaseSectionProps } from "@/types/content.types";

interface MembershipBenefit {
  id: string;
  membership_plan_id: string;
  benefit_text: string;
  display_order: number;
  is_active: boolean;
}

interface MembershipSectionProps extends BaseSectionProps {
  items: ({ benefits?: MembershipBenefit[] } & MembershipPlan)[];
}

export function MembershipSection({ items }: MembershipSectionProps) {
  const activePlans = items.filter((i) => i.is_active);

  if (activePlans.length === 0) {
    return null;
  }

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-12 text-center">Membership Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activePlans.map((plan) => (
            <div key={plan.id} className="rounded-lg border border-border p-6 hover:border-primary transition-colors">
              <h3 className="text-xl font-semibold text-primary mb-2">{plan.name}</h3>
              {plan.price !== null && plan.price !== undefined && (
                <p className="text-2xl font-bold text-foreground mb-2">KES {plan.price}</p>
              )}
              {plan.description && (
                <p className="text-text text-sm leading-relaxed mb-4">{plan.description}</p>
              )}
              {plan.benefits && plan.benefits.length > 0 && (
                <div className="space-y-2 mb-4">
                  <h4 className="text-sm font-medium text-primary mb-2">Benefits:</h4>
                  <ul className="list-disc list-inside text-text text-sm space-y-1">
                    {plan.benefits.filter((b) => b.is_active).map((b) => (
                      <li key={b.id}>{b.benefit_text}</li>
                    ))}
                  </ul>
                </div>
              )}
              <button className="w-full rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}