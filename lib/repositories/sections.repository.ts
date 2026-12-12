
import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import type {
  NavTreeItem,
  ActivePage,
  EnrichedSection,
  PageConfig,
  SectionTypeDef,
} from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

export async function getSectionsByPage(pageId: string): Promise<PageSection[]> {
  const supabase = createCookieLessClient();
  const { data, error } = await supabase
    .from("sections")
    .select(
      "id, page_id, section_type, title, content, display_order, is_active, config, anchor",
    )
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("[sections.repository] Failed to fetch sections:", error.message);
    return [];
  }
  return (data as PageSection[] ?? []).map((s) => ({ ...s, config: s.config ?? {} }));
}

export async function getSectionTypeDefs(keys: string[]): Promise<SectionTypeDef[]> {
  if (!keys || keys.length === 0) return [];
  const supabase = createCookieLessClient();
  const { data, error } = await supabase
    .from("section_types")
    .select(
      "key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active",
    )
    .in("key", keys)
    .eq("is_active", true);

  if (error) {
    console.error("[sections.repository] Failed to fetch section_types:", error.message);
    return [];
  }
  return (data as SectionTypeDef[] ?? []).map((st) => ({ ...st, default_config: st.default_config ?? {} }));
}

export function hasSectionPermission(sectionType: SectionTypeDef | null, page: ActivePage | null): boolean {
  if (!sectionType) return false;
  if (!sectionType.page_flag) return true;
  if (!page) return false;
  return Boolean(page[sectionType.page_flag as keyof ActivePage]);
}

export function enrichSectionsWithTypes(
  sections: PageSection[],
  sectionTypes: SectionTypeDef[],
  page: ActivePage | null,
): EnrichedSection[] {
  const typeMap = new Map<string, SectionTypeDef>(sectionTypes.map((st) => [st.key, st]));
  return sections
    .map((section) => {
      const sectionType = typeMap.get(section.section_type) ?? null;
      return { section, sectionType, canRender: hasSectionPermission(sectionType, page) };
    })
    .sort((a, b) => a.section.display_order - b.section.display_order);
}

export async function getPageConfig(slug: string): Promise<PageConfig | null> {
  const supabase = createCookieLessClient();
  const { data, error } = await supabase
    .from("website_pages")
    .select("route_path, nav_group, nav_order, show_in_nav, footer_groups, footer_order, is_active")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error || !data) {
    console.error("[sections.repository] Failed to fetch page config:", error?.message ?? "page not found");
    return null;
  }

  return {
    route_path: data.route_path ?? "",
    nav_group: data.nav_group ?? null,
    nav_order: data.nav_order ?? 0,
    show_in_nav: Boolean(data.show_in_nav),
    footer_groups: Array.isArray(data.footer_groups) ? (data.footer_groups as string[]) : [],
    footer_order: data.footer_order ?? 0,
  };
}

export async function getNavTree(): Promise<NavTreeItem[]> {
  const supabase = createCookieLessClient();
  const { data, error } = await supabase
    .from("website_pages")
    .select("name, slug, route_path, nav_group, nav_order, show_in_nav, is_active")
    .eq("is_active", true)
    .eq("show_in_nav", true)
    .order("nav_group", { ascending: true })
    .order("nav_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  const pages = data as Array<{
    name: string;
    slug: string;
    route_path: string | null;
    nav_group: string | null;
    nav_order: number | null;
    show_in_nav: boolean;
    is_active: boolean;
  }>;

  // Build nav items, filtering out invalid destinations
  const navItems: NavTreeItem[] = [];
  const seenRoutePaths = new Set<string>();

  for (const page of pages) {
    const routePath = page.route_path ?? "";
    if (!routePath || seenRoutePaths.has(routePath)) continue;
    seenRoutePaths.add(routePath);

    navItems.push({
      routePath,
      label: page.name,
      showInNav: page.show_in_nav,
      children: [],
      navOrder: page.nav_order ?? 0,
      navGroup: page.nav_group ?? undefined,
    });
  }

  // Sort by nav_order, then alphabetically as fallback
  navItems.sort((a, b) => a.navOrder - b.navOrder || a.label.localeCompare(b.label));

  return navItems;
}

export async function getSectionsWithTypes(pageId: string, page: ActivePage | null): Promise<EnrichedSection[]> {
  const sections = await getSectionsByPage(pageId);
  if (sections.length === 0) return [];
  const sectionTypeKeys = [...new Set(sections.map((s) => s.section_type))];
  const sectionTypes = await getSectionTypeDefs(sectionTypeKeys);
  return enrichSectionsWithTypes(sections, sectionTypes, page);
}

export async function getPageContent(pageSlug: string): Promise<{
  pageConfig: PageConfig | null;
  enrichedSections: EnrichedSection[];
}> {
  const supabase = createCookieLessClient();
  
  // Get page config from slug
  const { data: pageData, error: pageError } = await supabase
    .from("website_pages")
    .select("id, name, slug, route_path, nav_group, nav_order, show_in_nav, footer_groups, footer_order, is_active")
    .eq("slug", pageSlug)
    .eq("is_active", true)
    .single();

  if (pageError || !pageData) {
    console.error("[sections.repository] Failed to fetch page config:", pageError?.message ?? "page not found");
    return { pageConfig: null, enrichedSections: [] };
  }

  const pageConfig: PageConfig = {
    route_path: pageData.route_path ?? "",
    nav_group: pageData.nav_group ?? null,
    nav_order: pageData.nav_order ?? 0,
    show_in_nav: Boolean(pageData.show_in_nav),
    footer_groups: Array.isArray(pageData.footer_groups) ? (pageData.footer_groups as string[]) : [],
    footer_order: pageData.footer_order ?? 0,
  };

  // Get sections for this page
  const sections = await getSectionsByPage(pageData.id);
  if (sections.length === 0) {
    return { pageConfig, enrichedSections: [] };
  }

  // Get section type definitions
  const sectionTypeKeys = [...new Set(sections.map((s) => s.section_type))];
  const sectionTypes = await getSectionTypeDefs(sectionTypeKeys);

  // Enrich sections with type definitions
  const enrichedSections = enrichSectionsWithTypes(sections, sectionTypes, null); // No page-specific permissions for now

  return { pageConfig, enrichedSections };
}


