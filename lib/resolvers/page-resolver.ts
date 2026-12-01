import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import { createClient } from "@/lib/supabase/server";
import { resolveMedia } from "@/lib/media/resolve-media";
import { getPageConfig, getSectionsWithTypes } from "@/lib/repositories/sections.repository";
import { getSectionComponent } from "@/lib/section-registry";
import type {
  PageConfig,
  PageResolutionResult,
  SectionRenderInfo,
  SectionTypeDef,
} from "@/types/content.types";
import type { ActivePage, MediaAsset, SharedContent } from "@/types/content.types";

/**
 * Resolves a page by slug: fetches the page, its sections enriched with type definitions,
 * page config, shared content, and maps sections to their render components.
 *
 * Only active pages with active sections are returned. Section types not in the registry
 * fall back to UnknownSection.
 */
export async function resolvePage(slug: string): Promise<PageResolutionResult> {
  const supabase = await createClient();

  // 1. Fetch the active page by slug
  const { data: page, error: pageError } = await supabase
    .from("website_pages")
    .select("id, name, slug, is_active, service_cards_enabled, service_packages_enabled")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (pageError || !page) {
    return {
      page: null,
      config: null,
      sections: [],
      shared: { business: null, branding: null, logo: null, favicon: null, navigation: [], heroSlides: [] },
    };
  }

  // 2. Fetch page config (route_path, nav_group, footer_groups, etc.)
  const config = await getPageConfig(slug);

  // 3. Fetch sections enriched with types and permission checks
  const enrichedSections = await getSectionsWithTypes(page.id, page as ActivePage);

  // 4. Fetch shared content for media resolution
  const shared = await getSharedContent();

  // 5. Build media map from shared content assets
  const mediaMap = new Map<string, MediaAsset>();
  if (shared.logo) mediaMap.set(shared.logo.id, shared.logo);
  if (shared.favicon) mediaMap.set(shared.favicon.id, shared.favicon);
  (shared.navigation ?? []).forEach((card) => {
    if (card.media_id) mediaMap.set(card.media_id, { id: card.media_id, public_url: "", alt_text: null, is_active: true } as unknown as MediaAsset);
  });
  (shared.heroSlides ?? []).forEach((slide) => {
    if (slide.media_id && slide.media) mediaMap.set(slide.media_id, slide.media);
  });

  // 6. Map sections to plain serializable render info (no component refs)
  const sections: SectionRenderInfo[] = enrichedSections
    .filter((s) => s.canRender)
    .map((enriched) => {
      const id = enriched.section.config?.media_id;
      const media = typeof id === "string" ? mediaMap.get(id) ?? null : null;
      return {
        key: enriched.section.section_type,
        sectionType: enriched.sectionType,
        section: enriched.section,
        media,
        config: enriched.section.config ?? {},
        anchor: enriched.section.anchor,
      };
    });

  return {
    page: page as ActivePage,
    config,
    sections,
    shared,
  };
}

/** Fetches active page features scoped by page key. */
export { getPageFeatures } from "@/lib/repositories/pages.repository";