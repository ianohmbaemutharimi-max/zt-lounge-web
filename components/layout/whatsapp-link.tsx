"use client";

import Link from "next/link";

interface WhatsAppLinkProps {
  phoneNumber: string;
  label?: string;
  className?: string;
}

export function WhatsAppLink({ phoneNumber, label = "WhatsApp", className }: WhatsAppLinkProps) {
  const waUrl = `https://wa.me/${phoneNumber.replace(/\s/g, "")}`;

  return (
    <Link
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={`WhatsApp: ${phoneNumber}`}
    >
      {label}
    </Link>
  );
}