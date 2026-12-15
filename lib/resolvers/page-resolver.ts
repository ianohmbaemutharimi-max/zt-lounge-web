
import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import { getPageConfig, getSectionsWithTypes } from "@/lib/repositories/sections.repository";
import { loadSectionData } from "@/lib/repositories/section-data.repository";
import type {
  PageResolutionResult,
  SectionRenderInfo,
  PageConfig,
  EnrichedSection,
  SharedContent,
} from "@/types/content.types";
import type { ActivePage, MediaAsset, SectionType } from "@/types/content.types";
/**
 * Resolves a page by slug: fetches the page, its sections enriched with type definitions,
 * page config, shared content, and maps sections to their render components.
 *
 * Only active pages with active sections are returned. Section types not in the registry
 * fall back to UnknownSection.
 */
export async function resolvePage(slug: string): Promise<PageResolutionResult> {
  const supabase = createCookieLessClient();

  // 1. Fetch the active page by slug
  let page: ActivePage | null = null;

  try {
    const { data, error } = await supabase
      .from("website_pages")
      .select("id, name, slug, is_active, service_cards_enabled, service_packages_enabled")
      .eq("slug", slug)
      .eq("is_active", true)
      .limit(1)
      .single();

    if (error) {
      // single() throws PGRST114 when no rows match; treat as "not found"
      console.error(`[resolvePage] Page fetch error for slug "${slug}":`, error.message);
    } else if (data) {
      page = data as ActivePage;
    } else {
      console.log(`[resolvePage] No active page found for slug: "${slug}"`);
    }
  } catch (err) {
    console.error(`[resolvePage] Page fetch exception for slug "${slug}":`, err instanceof Error ? err.message : String(err));
  }

  // If page not found, return early with empty results
  if (!page) {
    return {
      page: null,
      config: null,
      sections: [],
      shared: { business: null, branding: null, logo: null, favicon: null, navigation: [], heroSlides: [] },
    };
  }

  // 2. Fetch page config (route_path, nav_group, footer_groups, etc.)
  let config: PageConfig | null = null;
  try {
    config = await getPageConfig(slug);
  } catch (err) {
    console.error("[resolvePage] Error fetching page config:", err);
    config = { route_path: slug, nav_group: null, nav_order: 0, show_in_nav: false, footer_groups: [], footer_order: 0 };
  }

  // 3. Fetch sections enriched with types and permission checks
  let enrichedSections: EnrichedSection[] = [];
  try {
    enrichedSections = await getSectionsWithTypes(page.id, page);
  } catch (err) {
    console.error("[resolvePage] Error fetching sections:", err);
    enrichedSections = [];
  }

  // 4. Fetch shared content for media resolution
  let shared: SharedContent = {
    business: null,
    branding: null,
    logo: null,
    favicon: null,
    navigation: [],
    heroSlides: [],
  };
  try {
    shared = await getSharedContent();
  } catch (err) {
    console.error("[resolvePage] Error fetching shared content:", err);
  }

  // 5. Build media map from shared content assets
  const mediaMap = new Map<string, MediaAsset>();
  if (shared.logo) mediaMap.set(shared.logo.id, shared.logo);
  if (shared.favicon) mediaMap.set(shared.favicon.id, shared.favicon);
  // Collect media IDs from navigation cards and hero slides for real resolution
  const navMediaIds = new Set<string>();
  (shared.navigation ?? []).forEach((card) => {
    if (card.media_id) navMediaIds.add(card.media_id);
  });
  (shared.heroSlides ?? []).forEach((slide) => {
    if (slide.media_id) navMediaIds.add(slide.media_id);
  });

  // Fetch real media records for navigation card and hero slide media IDs
  if (navMediaIds.size > 0) {
    try {
      const { data: navMediaAssets } = await supabase
        .from("media_assets")
        .select("id, public_url, alt_text, is_active")
        .in("id", Array.from(navMediaIds));
      (navMediaAssets ?? []).forEach((asset) => {
        mediaMap.set(asset.id, asset as unknown as MediaAsset);
      });
    } catch (err: unknown) {
      console.error("[page-resolver] Failed to fetch nav/hero media assets:", err);
    }
  }

  // 6. Load section data from source tables (hero_slides, info_cards, faqs, etc.)
  const sectionTypeMap = new Map<string, SectionType>();
  enrichedSections.forEach((s) => {
    if (s.sectionType) {
      sectionTypeMap.set(s.sectionType.key, {
        key: s.sectionType.key,
        label: s.sectionType.label,
        renderer: s.sectionType.renderer,
        scope_mode: s.sectionType.scope_mode as SectionType["scope_mode"],
        source_table: s.sectionType.source_table,
        scope_column: s.sectionType.scope_column,
        page_flag: s.sectionType.page_flag,
        default_config: s.sectionType.default_config,
        is_active: s.sectionType.is_active,
      });
    }
  });

  const loadableSections = enrichedSections
    .filter((s) => s.canRender)
    .map((s) => ({
      id: s.section.id,
      section_type: s.section.section_type,
      title: s.section.title,
      content: s.section.content,
    }));

  const loadedData = await loadSectionData({
    pageId: page.id,
    sections: loadableSections,
    sectionTypes: sectionTypeMap,
  });

  const dataBySectionId = new Map<string, unknown>();
  loadedData.forEach((ld) => {
    dataBySectionId.set(ld.sectionId, ld.data);
  });

  // 7. Map sections to plain serializable render info (no component refs)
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
        data: dataBySectionId.get(enriched.section.id) ?? null,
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