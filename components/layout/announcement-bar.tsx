"use client";

import { SharedContent } from "@/types/content.types";

interface AnnouncementBarProps {
  content: SharedContent;
  className?: string;
}

export function AnnouncementBar({ content, className }: AnnouncementBarProps) {
  const business = content.business;

  // Only render if there's meaningful announcement content available
  const announcement = business?.about_text;
  if (!announcement) return null;

  return (
    <div
      className={`
        hidden md:flex items-center justify-center gap-8 px-6 py-2 text-[0.7rem] tracking-widest uppercase
        bg-charcoal text-champagne/90 ${className ?? ""}
      `}
    >
      <span className="flex items-center gap-2">
        <svg
          className="w-3 h-3"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
        {announcement}
      </span>
      <span className="w-px h-3 bg-champagne/40" />
      <span>{business?.phone || ""}</span>
      <span className="w-px h-3 bg-champagne/40" />
      <span className="hidden lg:block">{business?.city || ""}</span>
    </div>
  );
}