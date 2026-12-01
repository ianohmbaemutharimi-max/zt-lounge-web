"use client";

import type { EnrichedSection } from "@/types/content.types";

interface UnknownSectionProps {
  section: EnrichedSection["section"];
  sectionType?: { key: string } | null;
}

/**
 * Fallback component rendered when a section_type is not in the allowlist
 * or has no matching registered component. Prevents page crashes from
 * misconfigured or unsupported section types.
 */
export function UnknownSection({ section, sectionType }: UnknownSectionProps) {
  const typeLabel = sectionType?.key ?? section.section_type;

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `[UnknownSection] section_type "${typeLabel}" is not registered in sectionRegistry`,
    );
  }

  return (
    <section
      className="py-16 md:py-24 bg-background border border-dashed border-border/50 rounded-lg"
      id={section.anchor ?? undefined}
    >
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-xl font-medium text-text mb-2">
          Section not yet implemented
        </h2>
        <p className="text-sm text-text/60">
          Section type "{typeLabel}" has no registered component.
        </p>
      </div>
    </section>
  );
}