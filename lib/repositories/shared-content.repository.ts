import { createClient } from "@/lib/supabase/server";
import { mapLegacyHref } from "@/lib/utils/route-mapping";
import {
  BusinessSettings,
  Branding,
  MediaAsset,
  NavCard,
  HeroSlide,
  SharedContent,
} from "@/types/content.types";
import { resolveMedia } from "@/lib/media/resolve-media";

interface QueryErrorInfo {
  query: string;
  message: string;
}

function logQueryError(info: QueryErrorInfo): void {
  // Server-side diagnostic only — never log credentials, personal data, or raw query payloads.
  console.error(`[shared-content.repository] Query failed: ${info.query} — ${info.message}`);
}

// Legacy HTML href → Next.js App Router route mapping
// Re-exported from lib/utils/route-mapping for convenience.
export { mapLegacyHref };

export async function getSharedContent(): Promise<SharedContent> {
  const supabase = await createClient();

  // Fetch business settings (single record, RLS allows anon read)
  let businessSettings: BusinessSettings | null = null;
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .limit(1)
      .maybeSingle();
    if (error) {
      logQueryError({ query: "business_settings", message: error.message });
    }
    businessSettings = (data as BusinessSettings | null) ?? null;
  } catch (err: unknown) {
    logQueryError({
      query: "business_settings",
      message: err instanceof Error ? err.message : String(err),
    });
  }

  // Fetch active branding
  let branding: Branding | null = null;
  try {
    const { data, error } = await supabase
      .from("branding")
      .select("*")
      .eq("is_active", true)
      .limit(1)
      .maybeSingle();
    if (error) {
      logQueryError({ query: "branding", message: error.message });
    }
    branding = (data as Branding | null) ?? null;
  } catch (err: unknown) {
    logQueryError({
      query: "branding",
      message: err instanceof Error ? err.message : String(err),
    });
  }

  // Fetch active nav cards (ordered by display_order)
  let navCardsRaw: NavCard[] = [];
  try {
    const { data, error } = await supabase
      .from("nav_cards")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) {
      logQueryError({ query: "nav_cards", message: error.message });
    }
    navCardsRaw = (data as NavCard[] ?? []) ?? [];
  } catch (err: unknown) {
    logQueryError({
      query: "nav_cards",
      message: err instanceof Error ? err.message : String(err),
    });
  }

  // Fetch active hero slides
  let heroSlidesRaw: HeroSlide[] = [];
  try {
    const { data, error } = await supabase
      .from("hero_slides")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) {
      logQueryError({ query: "hero_slides", message: error.message });
    }
    heroSlidesRaw = (data as HeroSlide[] ?? []) ?? [];
  } catch (err: unknown) {
    logQueryError({
      query: "hero_slides",
      message: err instanceof Error ? err.message : String(err),
    });
  }

  // Collect all media_ids that need resolution
  const mediaIds = new Set<string>();
  if (businessSettings?.logo_media_id) mediaIds.add(businessSettings.logo_media_id);
  if (businessSettings?.favicon_media_id) mediaIds.add(businessSettings.favicon_media_id);
  (navCardsRaw ?? []).forEach((card) => {
    if (card.media_id) mediaIds.add(card.media_id);
  });
  (heroSlidesRaw ?? []).forEach((slide) => {
    if (slide.media_id) mediaIds.add(slide.media_id);
  });

  // Fetch media assets in a single query
  const mediaMap = new Map<string, MediaAsset>();
  if (mediaIds.size > 0) {
    try {
      const { data: mediaAssets, error } = await supabase
        .from("media_assets")
        .select("*")
        .eq("is_active", true)
        .in("id", Array.from(mediaIds));
      if (error) {
        logQueryError({ query: "media_assets", message: error.message });
      }
      (mediaAssets ?? []).forEach((asset) => {
        mediaMap.set(asset.id, asset as MediaAsset);
      });
    } catch (err: unknown) {
      logQueryError({
        query: "media_assets",
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // Fetch branding_assets once (deduplicated — serves both logo and favicon)
  const brandingAssetsMap = new Map<string, { media_id: string | null; name: string }>();
  if (branding) {
    try {
      const { data: brandingAssets, error } = await supabase
        .from("branding_assets")
        .select("media_id, name, is_active")
        .eq("branding_id", branding.id)
        .eq("is_active", true);
      if (error) {
        logQueryError({ query: "branding_assets", message: error.message });
      }
      (brandingAssets ?? []).forEach((ba: { media_id: string | null; name: string }) => {
        if (ba.media_id) {
          brandingAssetsMap.set(ba.name, ba);
        }
      });
    } catch (err: unknown) {
      logQueryError({
        query: "branding_assets",
        message: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // Resolve logo from branding_assets → media_assets (business_settings.logo_media_id is NULL)
  let logo: MediaAsset | null = null;
  if (branding) {
    const primaryLogoAsset = brandingAssetsMap.get("Primary Logo");
    if (primaryLogoAsset?.media_id) {
      logo = resolveMedia(mediaMap.get(primaryLogoAsset.media_id) ?? null);
    }

    // Fallback: try business_settings.logo_media_id
    if (!logo && businessSettings?.logo_media_id) {
      logo = resolveMedia(mediaMap.get(businessSettings.logo_media_id) ?? null);
    }
  }

  // Resolve favicon from the shared branding_assets result
  let favicon: MediaAsset | null = null;
  if (branding) {
    const faviconAsset = brandingAssetsMap.get("Favicon");
    if (faviconAsset?.media_id) {
      favicon = resolveMedia(mediaMap.get(faviconAsset.media_id) ?? null);
    }

    // Fallback: try business_settings.favicon_media_id
    if (!favicon && businessSettings?.favicon_media_id) {
      favicon = resolveMedia(mediaMap.get(businessSettings.favicon_media_id) ?? null);
    }
  }

  // Resolve navigation card media
  const navigation: NavCard[] = (navCardsRaw ?? []).map((card) => ({
    ...card,
    media: resolveMedia(mediaMap.get(card.media_id ?? "") ?? null),
  }));

  // Resolve hero slide media
  const heroSlides: HeroSlide[] = (heroSlidesRaw ?? []).map((slide) => ({
    ...slide,
    media: resolveMedia(mediaMap.get(slide.media_id ?? "") ?? null),
  }));

  return {
    business: (businessSettings as BusinessSettings | null) ?? null,
    branding: (branding as Branding | null) ?? null,
    logo,
    favicon,
    navigation,
    heroSlides,
  };
}