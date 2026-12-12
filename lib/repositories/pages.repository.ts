import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import { resolveMediaForComponent } from "@/lib/media/resolve-media";
import {
  ActivePage,
  CrossSellItem,
  FAQ,
  MenuItem,
  PageFeature,
  PageSection,
  RoomLayout,
  SectionType,
  SectionRenderInfo,
  Promotion,
  MembershipPlan,
  HeroSlide,
} from "@/types/content.types";
import { loadSectionData } from "@/lib/repositories/section-data.repository";

export async function getActivePagesWithSections(): Promise<{ page: ActivePage; sections: SectionRenderInfo[] }[]> {
  const supabase = createCookieLessClient();

  const { data: pages, error: pagesError } = await supabase
    .from("website_pages")
    .select("id, name, slug, is_active, service_cards_enabled, service_packages_enabled")
    .eq("is_active", true)
    .order("name", { ascending: true });

  if (pagesError) {
    console.error("[pages.repository] Failed to fetch website_pages:", pagesError.message);
    return [];
  }

  if (!pages || pages.length === 0) return [];

  const pageIds = pages.map((p) => p.id);
  let sections: PageSection[] = [];
  const { data: sectionsData, error: sectionsError } = await supabase
    .from("sections")
    .select("id, page_id, section_type, title, content, display_order, is_active, config, anchor")
    .eq("is_active", true)
    .in("page_id", pageIds)
    .order("display_order", { ascending: true });

  if (sectionsError) {
    console.error("[pages.repository] Failed to fetch sections:", sectionsError.message);
  } else {
    sections = (sectionsData as PageSection[] | null) ?? [];
  }
  const sectionTypeKeys = [...new Set(sections.map((s) => s.section_type))];
  const sectionTypeMap = new Map<string, SectionType>();

  if (sectionTypeKeys.length > 0) {
    const { data: sectionTypes, error: typesError } = await supabase
      .from("section_types")
      .select("key, label, renderer, default_config, scope_mode, scope_column, source_table, page_flag, is_active")
      .in("key", sectionTypeKeys);

    if (typesError) {
      console.error("[pages.repository] Failed to fetch section_types:", typesError.message);
    } else {
      (sectionTypes ?? []).forEach((st) => {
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
  }

  // Build page-section entries (async to load source-table data per page)
  const pagesWithSections = await Promise.all(
    pages.map(async (page) => {
      const activePage = page as ActivePage;
      const pageSections: SectionRenderInfo[] = (sections ?? [])
        .filter((s) => s.page_id === page.id && s.is_active)
        .sort((a, b) => a.display_order - b.display_order)
        .filter((s) => {
          const st = sectionTypeMap.get(s.section_type);
          if (!st) return false;
          if (!st.page_flag) return true;
          return Boolean(activePage[st.page_flag as keyof ActivePage]);
        })
        .map((s) => {
          const st = sectionTypeMap.get(s.section_type) ?? null;
          return {
            key: s.section_type,
            sectionType: st
              ? {
                  key: st.key,
                  label: st.label,
                  renderer: st.renderer,
                  scope_mode: (st.scope_mode as "inline" | "column" | "global") ?? "global",
                  source_table: st.source_table ?? null,
                  scope_column: st.scope_column ?? null,
                  page_flag: st.page_flag ?? null,
                  default_config: st.default_config ?? {},
                  is_active: st.is_active,
                }
              : null,
            section: {
              id: s.id,
              page_id: s.page_id,
              section_type: s.section_type,
              title: s.title,
              content: s.content,
              display_order: s.display_order,
              is_active: s.is_active,
              config: s.config ?? {},
              anchor: s.anchor,
            },
            media: null,
            config: s.config ?? {},
            anchor: s.anchor,
            data: null,
          };
        });

      // Load source-table data for this page's sections
      const loadableSections = pageSections
        .filter((s) => s.sectionType)
        .map((s) => ({
          id: s.section.id,
          section_type: s.section.section_type,
          title: s.section.title,
          content: s.section.content,
        }));

      if (loadableSections.length > 0) {
        const sectionTypeMapForLoad = new Map<string, SectionType>();
        pageSections.forEach((s) => {
          if (s.sectionType) {
            sectionTypeMapForLoad.set(s.sectionType.key, {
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

        const loadedData = await loadSectionData({
          pageId: page.id,
          sections: loadableSections,
          sectionTypes: sectionTypeMapForLoad,
        });

        const dataBySectionId = new Map<string, unknown>();
        loadedData.forEach((ld) => {
          dataBySectionId.set(ld.sectionId, ld.data);
        });

        pageSections.forEach((s) => {
          s.data = dataBySectionId.get(s.section.id) ?? null;
        });
      }

      return { page: activePage, sections: pageSections };
    }),
  );

  return pagesWithSections;
}

/** Fetches active hero slides for a specific page. */
export async function getHeroSlidesByPage(pageId: string): Promise<HeroSlide[]> {
  const supabase = createCookieLessClient();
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
export async function getPromotionsForHomepage(): Promise<Promotion[]> {
  const supabase = createCookieLessClient();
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
  return (promotions as Promotion[]) ?? [];
}

/** Fetches active promotions for a specific page. */
export async function getPromotionsForPage(pageId: string): Promise<Promotion[]> {
  const supabase = createCookieLessClient();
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
  return (promotions as Promotion[]) ?? [];
}

/** Fetches all active membership plans. */
export async function getMembershipPlans(): Promise<MembershipPlan[]> {
  const supabase = createCookieLessClient();
  const { data: plans, error } = await supabase
    .from("membership_plans")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch membership plans:", error.message);
    return [];
  }
  return (plans as MembershipPlan[]) ?? [];
}

/** Get page features scoped by page key. */
export async function getPageFeatures(pageKey: string): Promise<PageFeature[]> {
  const supabase = createCookieLessClient();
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

/** Get menu items for a specific page with resolved media. */
export async function getMenuItems(pageId: string): Promise<MenuItem[]> {
  const supabase = createCookieLessClient();
  const { data: menuItems, error } = await supabase
    .from("menu_items")
    .select("*")
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch menu items:", error.message);
    return [];
  }

  // Resolve media assets for menu items
  const mediaIds = new Set<string>();
  (menuItems ?? []).forEach((item) => {
    if (item.media_id) mediaIds.add(item.media_id);
  });

  const mediaMap = new Map<string, { public_url: string | null; alt_text: string | null } | null>();
  if (mediaIds.size > 0) {
    try {
      const { data: mediaAssets, error: mediaError } = await supabase
        .from("media_assets")
        .select("id, public_url, alt_text, is_active")
        .in("id", Array.from(mediaIds));
      if (!mediaError && mediaAssets) {
        mediaAssets.forEach((asset) => {
          const resolved = resolveMediaForComponent(asset as unknown as import("@/types/content.types").MediaAsset);
          mediaMap.set(asset.id, resolved ?? { public_url: null, alt_text: null });
        });
      }
    } catch (err: unknown) {
      console.error("[pages.repository] Failed to fetch menu item media:", err);
    }
  }

  // Attach resolved media to each menu item
  return (menuItems ?? []).map((item) => ({
    ...item,
    media: item.media_id ? (mediaMap.get(item.media_id) ?? null) : null,
  } as MenuItem));
}

/** Get cross-sell items for a source page. */
export async function getCrossSellItems(sourcePageId: string): Promise<CrossSellItem[]> {
  const supabase = createCookieLessClient();
  const { data: items, error } = await supabase
    .from("cross_sell_items")
    .select("*")
    .eq("source_page_id", sourcePageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch cross-sell items:", error.message);
    return [];
  }
  return items ?? [];
}

/** Get FAQs for a specific page. */
export async function getFaqs(pageId: string): Promise<FAQ[]> {
  const supabase = createCookieLessClient();
  const { data: faqs, error } = await supabase
    .from("faqs")
    .select("*")
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch FAQs:", error.message);
    return [];
  }
  return faqs ?? [];
}

/** Get room layouts for a specific page. */
export async function getRoomLayouts(pageId: string): Promise<RoomLayout[]> {
  const supabase = createCookieLessClient();
  const { data: layouts, error } = await supabase
    .from("room_layouts")
    .select("*")
    .eq("page_id", pageId)
    .eq("is_active", true)
    .order("display_order", { ascending: true });
  if (error) {
    console.error("[pages.repository] Failed to fetch room layouts:", error.message);
    return [];
  }
  return layouts ?? [];
}



