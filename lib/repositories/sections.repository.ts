import { createClient } from "@/lib/supabase/server";
import type {
  ActivePage,
  EnrichedSection,
  PageConfig,
  SectionTypeDef,
} from "@/types/content.types";
import type { PageSection } from "@/types/content.types";

export async function getSectionsByPage(pageId: string): Promise<PageSection[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("page_sections")
    .select(
      "id, page_id, section_type, title, content, display_order, is_active, config, anchor",
    )
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (error) {
    console.error("[sections.repository] Failed to fetch page_sections:", error.message);
    return [];
  }
  return (data as PageSection[] ?? []).map((s) => ({ ...s, config: s.config ?? {} }));
}

export async function getSectionTypeDefs(keys: string[]): Promise<SectionTypeDef[]> {
  if (!keys || keys.length === 0) return [];
  const supabase = await createClient();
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
  const supabase = await createClient();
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

export async function getNavTree(): Promise<{
  groups: Record<string, { name: string; items: PageConfig[] }>;
  topLevel: PageConfig[];
}> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("website_pages")
    .select("name, slug, route_path, nav_group, nav_order, show_in_nav, footer_groups, footer_order, is_active")
    .eq("is_active", true)
    .eq("show_in_nav", true)
    .order("nav_group", { ascending: true })
    .order("nav_order", { ascending: true });

  if (error || !data) {
    return { groups: {}, topLevel: [] };
  }

  const pages = data as Array<{
    name: string;
    slug: string;
    route_path: string | null;
    nav_group: string | null;
    nav_order: number | null;
    show_in_nav: boolean;
    footer_groups: string[] | null;
    footer_order: number | null;
  }>;

  const groups: Record<string, { name: string; items: PageConfig[] }> = {};
  const topLevel: PageConfig[] = [];

  for (const page of pages) {
    const config: PageConfig = {
      route_path: page.route_path ?? "",
      nav_group: page.nav_group,
      nav_order: page.nav_order ?? 0,
      show_in_nav: true,
      footer_groups: Array.isArray(page.footer_groups) ? (page.footer_groups as string[]) : [],
      footer_order: page.footer_order ?? 0,
    };

    if (page.nav_group) {
      if (!groups[page.nav_group]) {
        groups[page.nav_group] = { name: page.nav_group, items: [] };
      }
      groups[page.nav_group].items.push(config);
    } else {
      topLevel.push(config);
    }
  }

  for (const groupName of Object.keys(groups)) {
    groups[groupName].items.sort((a, b) => a.nav_order - b.nav_order);
  }
  topLevel.sort((a, b) => a.nav_order - b.nav_order);

  return { groups, topLevel };
}

export async function getSectionsWithTypes(pageId: string, page: ActivePage | null): Promise<EnrichedSection[]> {
  const sections = await getSectionsByPage(pageId);
  if (sections.length === 0) return [];
  const sectionTypeKeys = [...new Set(sections.map((s) => s.section_type))];
  const sectionTypes = await getSectionTypeDefs(sectionTypeKeys);
  return enrichSectionsWithTypes(sections, sectionTypes, page);
}