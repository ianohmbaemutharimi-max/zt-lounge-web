import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import { SectionType } from "@/types/content.types";
import { resolveMedia } from "@/lib/media/resolve-media";

interface LoadedSectionData {
  sectionId: string;
  sectionType: string;
  data: unknown;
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
 */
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

    // Schema is known from migrations; filter on is_active directly.
    query = query.eq("is_active", true);

    // WI-1: Gallery central page shows ALL items with show_in_gallery_page=true
    // regardless of page_id; other pages stay scoped by page_id
    if (tableName === "gallery") {
      // Gallery page (895685c3-cb2f-44a1-8416-2e9c9995298f) shows all items with show_in_gallery_page=true
      // Other pages filter by their page_id
      const isGalleryPage = pageId === "895685c3-cb2f-44a1-8416-2e9c9995298f";
      if (isGalleryPage) {
        query = query.eq("show_in_gallery_page", true);
      } else if (scopeMode === "column" && scopeColumn) {
        query = query.eq(scopeColumn, pageId);
      }
    } else if (scopeMode === "column" && scopeColumn) {
      query = query.eq(scopeColumn, pageId);
    }

    const orderedQuery = query.order("display_order", { ascending: true });

    const { data, error } = await orderedQuery;

    if (error) {
      console.error(`[section-data.repository] Failed to fetch ${tableName}:`, error.message);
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
        const resolved = resolveMedia(asset as unknown as import("@/types/content.types").MediaAsset);
        mediaMap.set(asset.id, { public_url: resolved?.public_url ?? null, alt_text: resolved?.alt_text ?? null });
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
      const rowCopy = { ...row };
      const mediaId = row.media_id;
      if (mediaId && typeof mediaId === "string") {
        const media = mediaMap.get(mediaId);
        if (media) {
          (rowCopy as Record<string, unknown>).resolved_media_url = media.public_url;
          (rowCopy as Record<string, unknown>).resolved_media_alt = media.alt_text;
        }
      }
      return rowCopy;
    });

    results.push({ sectionId: section.id, sectionType: section.section_type, data: rowsWithMedia });
  }

  return results;
}
