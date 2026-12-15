
import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import { SectionType } from "@/types/content.types";
import { resolveMediaForComponent } from "@/lib/media/resolve-media";
import { getServiceHierarchyData } from "./service-hierarchy.repository";

interface LoadedSectionData {
  sectionId: string;
  sectionType: string;
  data: unknown;
}

interface SourceTableCapabilities {
  /** Whether the source table exposes an `is_active` flag to filter on. */
  isActive: boolean;
  /** Whether the source table exposes a `display_order` column to sort on. */
  displayOrder: boolean;
}

/**
 * Standard content tables expose both `is_active` and `display_order`.
 * Unlisted tables inherit this, so newly added content tables keep working
 * without touching this file.
 */
const DEFAULT_TABLE_CAPABILITIES: SourceTableCapabilities = {
  isActive: true,
  displayOrder: true,
};

/**
 * Per-source-table capability overrides.
 *
 * `section_types.source_table` values are not uniform. `business_settings` is a
 * single configuration row (business name, address, hours, coordinates) and has
 * neither `is_active` nor `display_order`. PostgREST rejects the entire request
 * when a filter or order references a missing column, which previously collapsed
 * `contact_info` and `location` to an empty array. A table must opt out here
 * explicitly rather than relying on runtime schema introspection.
 */
const SOURCE_TABLE_CAPABILITIES: Record<string, SourceTableCapabilities> = {
  business_settings: { isActive: false, displayOrder: false },
};

function getTableCapabilities(tableName: string): SourceTableCapabilities {
  return SOURCE_TABLE_CAPABILITIES[tableName] ?? DEFAULT_TABLE_CAPABILITIES;
}

/**
 * Loads data for all active sections of a page from their respective source tables.
 * Uses scope_mode to determine how to scope the query:
 *   - column: WHERE scope_column = page_id
 *   - global: no scope filter (fetch all from source_table)
 *   - inline: use section.title / section.content directly
 * The section_types table's source_table column determines whether data comes from
 * service_card_types (card type) or service_categories (service category).
 *
 * Batches queries: one query per distinct source_table per page.
 * Resolves media_id -> media_assets.public_url via resolveMedia().
 * 
 * Updated MediaAsset type to properly handle nullable public_url field.
 */
export interface ServiceSectionData {
  categories: Array<{
    category: {
      id: string;
      name: string;
      slug: string;
      description: string | null;
      media_id: string | null;
      display_order: number;
      is_active: boolean;
    };
    services: Array<{
      service: {
        id: string;
        service_category_id: string | null;
        service_card_type_id: string | null;
        name: string;
        description: string | null;
        price: number | string | null;
        media_id: string | null;
        display_order: number;
        is_active: boolean;
      };
      navCards: Array<{
        id: string;
        page_id: string;
        service_card_type_id: string;
        name: string;
        slug: string;
        description: string | null;
        tag: string | null;
        icon: string | null;
        href: string;
        media_id: string | null;
        alt_text: string | null;
        featured: boolean;
        is_active: boolean;
        display_order: number;
        image_url: string | null;
        media: { public_url: string | null; alt_text: string | null } | null;
      }>;
      infoCards: Array<{
        id: string;
        page_id: string;
        service_card_type_id: string;
        name: string;
        slug: string;
        description: string | null;
        tag: string | null;
        icon: string | null;
        media_id: string | null;
        alt_text: string | null;
        featured: boolean;
        is_active: boolean;
        display_order: number;
        image_url: string | null;
        media: { public_url: string | null; alt_text: string | null } | null;
      }>;
      packageCards: Array<{
        id: string;
        page_id: string;
        service_card_type_id: string;
        name: string;
        slug: string;
        description: string | null;
        tag: string | null;
        icon: string | null;
        media_id: string | null;
        alt_text: string | null;
        featured: boolean;
        is_active: boolean;
        display_order: number;
        image_url: string | null;
        media: { public_url: string | null; alt_text: string | null } | null;
      }>;
    }>;
  }>;
}

export async function loadServiceSectionData(pageId: string): Promise<ServiceSectionData> {
  const hierarchy = await getServiceHierarchyData(pageId);
  
  return {
    categories: hierarchy.categories.map(cat => ({
      category: {
        id: cat.category.id,
        name: cat.category.name,
        slug: cat.category.slug,
        description: cat.category.description,
        media_id: cat.category.media_id,
        display_order: cat.category.display_order,
        is_active: cat.category.is_active,
      },
      services: cat.services.map(service => ({
        service: {
          id: service.service.id,
          service_category_id: service.service.service_category_id,
          service_card_type_id: service.service.service_card_type_id,
          name: service.service.name,
          description: service.service.description,
          price: service.service.price,
          media_id: service.service.media_id,
          display_order: service.service.display_order,
          is_active: service.service.is_active,
        },
        navCards: service.navCards,
        infoCards: service.infoCards,
        packageCards: service.packageCards,
      })),
    })),
  };
}

export async function loadSectionData({
  pageId,
  sections,
  sectionTypes,
}: {
  pageId: string;
  sections: { id: string; section_type: string; title?: string | null; content?: string | null }[];
  sectionTypes: Map<string, SectionType>;
}): Promise<LoadedSectionData[]> {
  const supabase = createCookieLessClient();
  const sectionsByType = new Map<string, typeof sections>();
  for (const section of sections) {
    const existing = sectionsByType.get(section.section_type) ?? [];
    existing.push(section);
    sectionsByType.set(section.section_type, existing);
  }

  const tableToTypes = new Map<string, string[]>();
  const inlineResults = new Map<string, { title: string | null; content: string | null }>();

  for (const [sectionTypeKey, typeSections] of sectionsByType) {
    const st = sectionTypes.get(sectionTypeKey);
    if (!st) continue;

    if (st.scope_mode === "inline") {
      for (const s of typeSections) {
        inlineResults.set(s.id, { title: s.title ?? null, content: s.content ?? null });
      }
      continue;
    }

    if (!st.source_table) continue;

    const existing = tableToTypes.get(st.source_table) ?? [];
    if (!existing.includes(sectionTypeKey)) {
      existing.push(sectionTypeKey);
      tableToTypes.set(st.source_table, existing);
    }
  }

  interface DbRow extends Record<string, unknown> {
    media_id?: string | null;
    display_order?: number;
    is_active?: boolean;
    [key: string]: unknown;
  }

  const tableData = new Map<string, DbRow[]>();
  const allMediaIds = new Set<string>();

  for (const tableName of tableToTypes.keys()) {
    const typeKeys = tableToTypes.get(tableName) ?? [];

    let scopeMode: string | null = null;
    let scopeColumn: string | null = null;
    for (const tk of typeKeys) {
      const st = sectionTypes.get(tk);
      if (st) { scopeMode = st.scope_mode; scopeColumn = st.scope_column; break; }
    }

    let query = supabase.from(tableName).select("*");

    const capabilities = getTableCapabilities(tableName);

    if (capabilities.isActive) {
      query = query.eq("is_active", true);
    }

    if (tableName === "gallery") {
  // Gallery page: fetch items with show_in_gallery_page=true via scope_column (page_id)
  // Other pages filter by their page_id from scope_column
  if (scopeMode === "column" && scopeColumn) {
    query = query.eq(scopeColumn, pageId);
  } else {
    // Fallback: show all items with show_in_gallery_page=true
    query = query.eq("show_in_gallery_page", true);
  }
} else if (scopeMode === "column" && scopeColumn) {
  query = query.eq(scopeColumn, pageId);
}

    const orderedQuery = capabilities.displayOrder
      ? query.order("display_order", { ascending: true })
      : query;

    const { data, error } = await orderedQuery;

    if (error) {
      console.error(
        `[section-data.repository] Failed to fetch ${tableName} (section types: ${typeKeys.join(", ")}):`,
        error.message
      );
      tableData.set(tableName, []);
      continue;
    }

    const rows = (data ?? []) as Record<string, unknown>[];
    for (const row of rows) {
      if (row.media_id && typeof row.media_id === "string") allMediaIds.add(row.media_id);
    }
    tableData.set(tableName, rows);
  }

  const mediaMap = new Map<string, { public_url: string | null; alt_text: string | null }>();
  if (allMediaIds.size > 0) {
    const { data: mediaAssets, error: mediaError } = await supabase
      .from("media_assets")
      .select("id, public_url, alt_text, is_active")
      .in("id", Array.from(allMediaIds));

    if (!mediaError && mediaAssets) {
      for (const asset of mediaAssets) {
        const resolved = resolveMediaForComponent(asset as unknown as import("@/types/content.types").MediaAsset);
        mediaMap.set(asset.id, resolved ?? { public_url: null, alt_text: null });
      }
    }
  }

  const results: LoadedSectionData[] = [];

  for (const section of sections) {
    const st = sectionTypes.get(section.section_type);
    if (!st) { results.push({ sectionId: section.id, sectionType: section.section_type, data: null }); continue; }

    if (st.scope_mode === "inline") {
      const inline = inlineResults.get(section.id);
      results.push({
        sectionId: section.id,
        sectionType: section.section_type,
        data: inline ?? { title: section.title ?? null, content: section.content ?? null },
      });
      continue;
    }

    if (!st.source_table) { results.push({ sectionId: section.id, sectionType: section.section_type, data: null }); continue; }

    const rows = tableData.get(st.source_table) ?? [];
    const rowsWithMedia = rows.map((row: DbRow) => {
      const rowCopy = { ...row } as Record<string, unknown>;
      const mediaId = row.media_id;
      if (mediaId && typeof mediaId === "string") {
        const media = mediaMap.get(mediaId);
        if (media) {
          rowCopy.resolved_media_url = media.public_url;
          rowCopy.resolved_media_alt = media.alt_text;
        }
      }
      return rowCopy;
    });

    results.push({ sectionId: section.id, sectionType: section.section_type, data: rowsWithMedia });
  }

  return results;
}
