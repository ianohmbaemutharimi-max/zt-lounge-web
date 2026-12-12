import { getMembershipPlans } from "@/lib/repositories/pages.repository";
import type { MembershipPlan } from "@/types/content.types";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

interface MembershipTeaserProps extends BaseSectionProps {
  plans?: MembershipPlan[];
}

export async function MembershipTeaser({ plans, data, section }: MembershipTeaserProps & { section?: PageSection }) {
  let resolvedPlans: MembershipPlan[] = [];
  if (plans && plans.length > 0) {
    resolvedPlans = plans;
  } else if (Array.isArray(data)) {
    resolvedPlans = data as MembershipPlan[];
  } else {
    resolvedPlans = await getMembershipPlans();
  }

  if (resolvedPlans.length === 0) {
    return null;
  }

  const firstPlan = resolvedPlans[0];

  return (
    <section className="py-24 md:py-32 bg-charcoal" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-6 tracking-tight">
              {firstPlan.name} Membership
            </h2>
            {firstPlan.description && (
              <p className="text-charcoal/90 mb-10 max-w-lg leading-relaxed">
                {firstPlan.description}
              </p>
            )}
            <div className="grid grid-cols-2 gap-6">
              <div className="border border-border/60 p-6">
                <p className="text-lg font-serif font-semibold text-primary-foreground mb-2">
                  Annual: KES {firstPlan.annual_price.toLocaleString()}
                </p>
                <p className="text-sm text-charcoal/60">
                  {firstPlan.registration_fee} registration fee
                </p>
              </div>
              <div className="border border-border/60 p-6">
                <p className="text-sm font-semibold text-primary-foreground mb-3">
                  Benefits include:
                </p>
                <ul className="list-disc list-inside text-sm text-charcoal/60 space-y-2">
                  <li>Access to all lounge areas</li>
                  <li>VIP treatment</li>
                  <li>Exclusive events invitations</li>
                  <li>Discounts on services</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}