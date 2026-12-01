import { createClient } from "@/lib/supabase/server";
import { ActivePage, PageFeature, SectionType } from "@/types/content.types";
import { HeroSlide } from "@/types/content.types";

interface PageSectionWithType {
  section: {
    id: string;
    page_id: string;
    section_type: string;
    title: string | null;
    content: string | null;
    display_order: number;
    is_active: boolean;
    config: Record<string, unknown>;
    anchor: string | null;
  };
  sectionType: SectionType | null;
}

export async function getActivePagesWithSections(): Promise<{ page: ActivePage; sections: PageSectionWithType[] }[]> {
  const supabase = await createClient();

  // Fetch all active pages
  const { data: pages, error: pagesError } = await supabase
    .from("website_pages")
    .select("id, name, slug, is_active")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (pagesError) {
    console.error("[pages.repository] Failed to fetch website_pages:", pagesError.message);
    return [];
  }

  if (!pages || pages.length === 0) {
    return [];
  }

  // Fetch all active sections for these pages
  const pageIds = pages.map((p) => p.id);
  const { data: sections, error: sectionsError } = await supabase
    .from("page_sections")
    .select("id, page_id, section_type, title, content, display_order, is_active, config, anchor")
    .eq("is_active", true)
    .in("page_id", pageIds)
    .order("display_order", { ascending: true });

  if (sectionsError) {
    console.error("[pages.repository] Failed to fetch page_sections:", sectionsError.message);
    return [];
  }

  // Fetch section types for enrichment
  const sectionTypeKeys = [...new Set((sections ?? []).map((s) => s.section_type))];
  const { data: sectionTypes, error: typesError } = await supabase
    .from("section_types")
    .select("key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active")
    .in("key", sectionTypeKeys);

  if (typesError) {
    console.error("[pages.repository] Failed to fetch section_types:", typesError.message);
    return [];
  }

  // Build section type map
  const sectionTypeMap = new Map<string, SectionType>();
  if (sectionTypes) {
    sectionTypes.forEach((st) => {
      const typed = st as SectionType;
      sectionTypeMap.set(typed.key, {
        key: typed.key,
        label: typed.label,
        renderer: typed.renderer,
        default_config: typed.default_config || {},
        scope_mode: typed.scope_mode ?? "global",
        scope_column: typed.scope_column,
        source_table: typed.source_table,
        page_flag: typed.page_flag,
        is_active: typed.is_active,
      });
    });
  }

  // Group sections by page and enrich with section type info
  const pagesWithSections = pages.map((page) => {
    const pageSections = (sections ?? [])
      .filter((s) => s.page_id === page.id && s.is_active)
      .sort((a, b) => a.display_order - b.display_order);

    const enrichedSections = pageSections.map((section) => ({
      section: {
        id: section.id,
        page_id: section.page_id,
        section_type: section.section_type,
        title: section.title,
        content: section.content,
        display_order: section.display_order,
        is_active: section.is_active,
        config: section.config ?? {},
        anchor: section.anchor,
      },
      sectionType: sectionTypeMap.get(section.section_type) ?? null,
    }));

    return {
      page,
      sections: enrichedSections,
    };
  });

  return pagesWithSections;
}

/**
 * Fetches a single active page by slug with its associated sections.
 * 
 * @param slug - The page slug to look up (e.g., "lounge", "restaurant", "events", etc.)
 */
export async function getPageBySlug(slug: string): Promise<{
  page: ActivePage | null;
  sections: PageSectionWithType[];
}> {
  const supabase = await createClient();

  // Fetch the active page by slug
  const { data: page, error: pageError } = await supabase
    .from("website_pages")
    .select("id, name, slug, is_active")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (pageError || !page) {
    console.error("[pages.repository] Page not found for slug:", slug, pageError?.message);
    return { page: null, sections: [] };
  }

  // Fetch active sections for this page
  const { data: sections, error: sectionsError } = await supabase
    .from("page_sections")
    .select("id, page_id, section_type, title, content, display_order, is_active, config, anchor")
    .eq("page_id", page.id)
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (sectionsError) {
    console.error("[pages.repository] Failed to fetch page_sections for page:", sectionsError.message);
    return { page, sections: [] };
  }

  // Fetch section types for enrichment
  const sectionTypeKeys = [...new Set((sections ?? []).map((s) => s.section_type))];
  const { data: sectionTypes, error: typesError } = await supabase
    .from("section_types")
    .select("key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active")
    .in("key", sectionTypeKeys);

  if (typesError) {
    console.error("[pages.repository] Failed to fetch section_types:", typesError.message);
    return { page, sections: (sections ?? []).map((s) => ({ section: s, sectionType: null })) };
  }

  // Build section type map
  const sectionTypeMap = new Map<string, SectionType>();
  if (sectionTypes) {
    sectionTypes.forEach((st) => {
      const typed = st as SectionType;
      sectionTypeMap.set(typed.key, {
        key: typed.key,
        label: typed.label,
        renderer: typed.renderer,
        default_config: typed.default_config ?? {},
        scope_mode: typed.scope_mode ?? "global",
        scope_column: typed.scope_column,
        source_table: typed.source_table,
        page_flag: typed.page_flag,
        is_active: typed.is_active,
      });
    });
  }

  // Enrich sections with type info
  const enrichedSections = (sections ?? []).map((section) => ({
    section: {
      id: section.id,
      page_id: section.page_id,
      section_type: section.section_type,
      title: section.title,
      content: section.content,
      display_order: section.display_order,
      is_active: section.is_active,
      config: section.config ?? {},
      anchor: section.anchor,
    },
    sectionType: sectionTypeMap.get(section.section_type) ?? null,
  }));

  return { page, sections: enrichedSections };
}

/** Fetches active hero slides for a specific page. */
export async function getHeroSlidesByPage(pageId: string): Promise<HeroSlide[]> {
  const supabase = await createClient();
  const { data: heroSlides, error } = await supabase
    .from("hero_slides")
    .select("*")
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch hero slides:", error.message);
    return [];
  }
  return (heroSlides as HeroSlide[] ?? []) ?? [];
}

/** Fetches active homepage promotions. */
export async function getPromotionsForHomepage(): Promise<any[]> {
  const supabase = await createClient();
  const { data: promotions, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("is_active", true)
    .eq("show_on_homepage", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch homepage promotions:", error.message);
    return [];
  }
  return (promotions as any[] ?? []) ?? [];
}

/** Fetches active promotions for a specific page. */
export async function getPromotionsForPage(pageId: string): Promise<any[]> {
  const supabase = await createClient();
  const { data: promotions, error } = await supabase
    .from("promotions")
    .select("*")
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch promotions:", error.message);
    return [];
  }
  return (promotions as any[] ?? []) ?? [];
}

/** Fetches all active membership plans. */
export async function getMembershipPlans(): Promise<any[]> {
  const supabase = await createClient();
  const { data: plans, error } = await supabase
    .from("membership_plans")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch membership plans:", error.message);
    return [];
  }
  return (plans as any[] ?? []) ?? [];
}

/** Get page features scoped by page key. */
export async function getPageFeatures(pageKey: string): Promise<PageFeature[]> {
  const supabase = await createClient();
  const { data: features, error } = await supabase
    .from("page_features")
    .select("*")
    .eq("page_key", pageKey)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch page features:", error.message);
    return [];
  }
  return features ?? [];
}



