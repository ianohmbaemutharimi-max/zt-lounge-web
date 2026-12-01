import Image from "next/image";
import Link from "next/link";
import { getMembershipPlans } from "@/lib/repositories/pages.repository";
import { MembershipPlan } from "@/types/content.types";

interface MembershipTeaserProps {
  plans: MembershipPlan[];
}

export function MembershipTeaser({ plans }: MembershipTeaserProps) {
  if (plans.length === 0) {
    return null;
  }

  const firstPlan = plans[0];

  return (
    <section className="py-24 md:py-32 bg-charcoal">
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
          <div className="hidden lg:block relative z-0">
            <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/20">
              <Image
                src="/membership-banner.jpg"
                alt="Membership benefits"
                width={600}
                height={300}
                className="w-full h-48 object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}