import { getSectionComponent } from "@/lib/section-registry";
import type { SectionRenderInfo } from "@/types/content.types";

export function SectionRenderer({ sections }: { sections: SectionRenderInfo[] }) {
  // Respect database visibility: only render active sections in display_order
  const visibleSections = sections
    .filter((s) => s.section.is_active)
    .sort((a, b) => a.section.display_order - b.section.display_order);
  
  return (
    <>
      {visibleSections.map((s) => {
        const Component = getSectionComponent(s.section.section_type);
        return (
          <Component
            key={s.section.id}
            section={s.section}
            media={s.media}
            config={s.config}
            anchor={s.anchor}
            data={s.data}
          />
        );
      })}
    </>
  );
}
