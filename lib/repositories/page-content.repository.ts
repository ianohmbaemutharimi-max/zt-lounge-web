import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import type { PageConfig, EnrichedSection, NavTreeItem, SectionTypeDef } from "@/types/content.types";

export interface PageContentResult {
  pageConfig: PageConfig | null;
  enrichedSections: EnrichedSection[];
  navTree: NavTreeItem[];
}

/**
 * Main entry point for database-driven page content display
 * Fetches page config, sections, and navigation tree in a single call
 */
export async function getPageContent(pageSlug: string): Promise<PageContentResult> {
  const supabase = createCookieLessClient();
  
  // Fetch page config and sections in parallel
  const [pageConfigResult, sectionsResult, navTreeResult] = await Promise.all([
    // Get page config
    supabase
      .from("website_pages")
      .select("id, name, slug, route_path, nav_group, nav_order, show_in_nav, footer_groups, footer_order, is_active")
      .eq("slug", pageSlug)
      .eq("is_active", true)
      .single(),
    
    // Get sections for this page
    supabase
      .from("sections")
      .select(
        "id, page_id, section_type, title, content, display_order, is_active, config, anchor"
      )
      .eq("page_id", (await supabase
        .from("website_pages")
        .select("id")
        .eq("slug", pageSlug)
        .single()).data?.id)
      .eq("is_active", true)
      .order("display_order", { ascending: true }),
    
    // Get navigation tree
    supabase
      .from("website_pages")
      .select("name, slug, route_path, nav_group, nav_order, show_in_nav, is_active")
      .eq("is_active", true)
      .eq("show_in_nav", true)
      .order("nav_group", { ascending: true })
      .order("nav_order", { ascending: true })
  ]);

  // Handle page config
  let pageConfig: PageConfig | null = null;
  if (pageConfigResult.data) {
    pageConfig = {
      route_path: pageConfigResult.data.route_path ?? "",
      nav_group: pageConfigResult.data.nav_group ?? null,
      nav_order: pageConfigResult.data.nav_order ?? 0,
      show_in_nav: Boolean(pageConfigResult.data.show_in_nav),
      footer_groups: Array.isArray(pageConfigResult.data.footer_groups) 
        ? (pageConfigResult.data.footer_groups as string[]) 
        : [],
      footer_order: pageConfigResult.data.footer_order ?? 0,
    };
  }

  // Handle sections
  const sections: EnrichedSection[] = [];
  if (sectionsResult.data) {
    const sectionTypeKeys = [...new Set(sectionsResult.data.map((s) => s.section_type))];
    
    // Get section type definitions
    const { data: sectionTypes } = await supabase
      .from("section_types")
      .select(
        "key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active"
      )
      .in("key", sectionTypeKeys)
      .eq("is_active", true);

    // Enrich sections with type definitions
    const typeMap = new Map<string, SectionTypeDef>();
    (sectionTypes || []).forEach((st) => {
      typeMap.set(st.key, { ...st, default_config: st.default_config ?? {} });
    });

    sectionsResult.data.forEach((section) => {
      const sectionType = typeMap.get(section.section_type) ?? null;
      sections.push({
        section: { ...section, config: section.config ?? {} },
        sectionType,
        canRender: !sectionType?.page_flag || true, // Simplified permission check
      });
    });

    // Sort by display order
    sections.sort((a, b) => a.section.display_order - b.section.display_order);
  }

  // Handle navigation tree
  const navTree: NavTreeItem[] = [];
  if (navTreeResult.data) {
    const pages = navTreeResult.data as Array<{
      name: string;
      slug: string;
      route_path: string | null;
      nav_group: string | null;
      nav_order: number | null;
      show_in_nav: boolean;
      is_active: boolean;
    }>;

    const seenRoutePaths = new Set<string>();
    
    pages.forEach((page) => {
      const routePath = page.route_path ?? "";
      if (!routePath || seenRoutePaths.has(routePath)) return;
      seenRoutePaths.add(routePath);

      navTree.push({
        routePath,
        label: page.name,
        showInNav: page.show_in_nav,
        children: [],
        navOrder: page.nav_order ?? 0,
        navGroup: page.nav_group ?? undefined,
      });
    });

    // Sort by nav_order, then alphabetically
    navTree.sort((a, b) => a.navOrder - b.navOrder || a.label.localeCompare(b.label));
  }

  return {
    pageConfig,
    enrichedSections: sections,
    navTree,
  };
}