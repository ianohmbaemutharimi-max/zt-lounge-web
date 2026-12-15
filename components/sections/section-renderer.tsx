import { getSectionComponent } from "@/lib/section-registry";
import type { SectionRenderInfo, ActivePage } from "@/types/content.types";

export function SectionRenderer({ sections, page }: { sections: SectionRenderInfo[]; page?: ActivePage }) {
  // Respect database visibility: only render active sections in display_order
  let visibleSections = sections
    .filter((s) => s.section.is_active)
    .sort((a, b) => a.section.display_order - b.section.display_order);

  // Respect feature flags from page config
  if (page) {
    const serviceCardsEnabled = page.service_cards_enabled === true;
    const servicePackagesEnabled = page.service_packages_enabled === true;

    // Section types controlled by service_cards_enabled
    const serviceCardSectionTypes = [
      "info_cards",
      "nav_cards",
      "features",
    ];

    // Section types controlled by service_packages_enabled
    const servicePackageSectionTypes = [
      "pricing",
      "rooms",
    ];

    if (!serviceCardsEnabled) {
      visibleSections = visibleSections.filter(
        (s) => !serviceCardSectionTypes.includes(s.section.section_type)
      );
    }

    if (!servicePackagesEnabled) {
      visibleSections = visibleSections.filter(
        (s) => !servicePackageSectionTypes.includes(s.section.section_type)
      );
    }
  }
  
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
