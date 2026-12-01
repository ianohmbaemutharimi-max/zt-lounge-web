import Image from "next/image";

import { MembershipPlan } from "@/types/content.types";

interface MembershipDetailDialogProps {
  onClose: () => void;
  plan: MembershipPlan | null;
}

export function MembershipDetailDialog({ onClose, plan }: MembershipDetailDialogProps) {
  if (!plan) {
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

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-primary">{plan.name} Membership</h3>

          <p className="text-text mb-2">
            {plan.description ?? "Membership plan with various benefits"}
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-primary mb-1">
                Annual Price
              </p>
              <p className="text-3xl font-bold text-primary">{plan.annual_price} KES</p>
              <p className="text-sm text-text/60">
                {plan.registration_fee} registration fee
              </p>
            </div>

            <div>
              <p className="text-sm font-medium text-primary mb-1">
                Benefits
              </p>
              <ul className="list-disc list-inside text-sm text-text/60 space-y-1">
                <li>Access to all lounge areas</li>
                <li>VIP treatment</li>
                <li>Exclusive events invitations</li>
                <li>Discounts on services</li>
                <li>Priority booking</li>
              </ul>
            </div>
          </div>

          {plan.benefits && plan.benefits.length > 0 && (
            <div>
              <p className="text-sm font-medium text-primary mb-1">
                Additional Benefits
              </p>
              <ul className="list-disc list-inside text-sm text-text/60 space-y-1">
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}