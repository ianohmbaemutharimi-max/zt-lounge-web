
import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import {
  BusinessSettings,
  Branding,
  MediaAsset,
  NavCard,
  HeroSlide,
  SharedContent,
} from "@/types/content.types";
import { resolveMediaForComponent } from "@/lib/media/resolve-media";

interface QueryErrorInfo {
  query: string;
  message: string;
}

function logQueryError(info: QueryErrorInfo): void {
  // Server-side diagnostic only — never log credentials, personal data, or raw query payloads.
  console.error(`[shared-content.repository] Query failed: ${info.query} — ${info.message}`);
}

export async function getSharedContent(): Promise<SharedContent> {
  const supabase = createCookieLessClient();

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
    // Use null default on error — do not collapse entire shared content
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
    // Use null default on error — do not collapse entire shared content
  }

  // Fetch active nav_cards for navigation
  // nav_cards.service_card_type_id -> card type, nav_cards.page_id -> page scope
  let navCardsRaw: NavCard[] = [];
  try {
    const { data, error } = await supabase
      .from("nav_cards")
      .select("id, page_id, service_card_type_id, name, slug, description, tag, icon, href, media_id, alt_text, featured, is_active, display_order, image_url")
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) {
      logQueryError({ query: "nav_cards", message: error.message });
    }
    navCardsRaw = (data as NavCard[] | null) ?? [];
  } catch (err: unknown) {
    logQueryError({
      query: "nav_cards",
      message: err instanceof Error ? err.message : String(err),
    });
    // Use empty array default on error — do not collapse entire shared content
    navCardsRaw = [];
  }

  // Collect nav_card media_ids for resolution
  const navMediaIds = new Set<string>();
  (navCardsRaw ?? []).forEach((card) => {
    if (card.media_id) navMediaIds.add(card.media_id);
  });

  // Resolve nav_card media
  const navMediaMap = new Map<string, { public_url: string | null; alt_text: string | null } | null>();
  if (navMediaIds.size > 0) {
    try {
      const { data: navMediaAssets, error } = await supabase
        .from("media_assets")
        .select("id, public_url, alt_text, is_active")
        .in("id", Array.from(navMediaIds));
      if (error) {
        logQueryError({ query: "nav_cards_media", message: error.message });
      }
      (navMediaAssets ?? []).forEach((asset) => {
        navMediaMap.set(asset.id, resolveMediaForComponent(asset as unknown as import("@/types/content.types").MediaAsset));
      });
    } catch (err: unknown) {
      logQueryError({
        query: "nav_cards_media",
        message: err instanceof Error ? err.message : String(err),
      });
      // Use empty map default on error
    }
  }

  // Build navigation items from nav_cards, resolving each card's media asset
  const navigation: NavCard[] = (navCardsRaw ?? []).map((card) => {
    const media = card.media_id ? (navMediaMap.get(card.media_id) ?? null) : null;
    return {
      id: card.id,
      page_id: card.page_id,
      service_card_type_id: card.service_card_type_id,
      name: card.name,
      slug: card.slug,
      description: card.description,
      tag: card.tag,
      icon: card.icon,
      href: card.href,
      media_id: card.media_id,
      alt_text: card.alt_text,
      featured: card.featured ?? false,
      is_active: card.is_active,
      display_order: card.display_order,
      image_url: card.image_url,
      media,
    };
  });
  // Hero slides are scoped by page_id — use the homepage as default scope
  // since getSharedContent is called from layout (no specific page context)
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
    // Use empty array default on error — do not collapse entire shared content
    heroSlidesRaw = [];
  }

  // Fetch branding_assets once (deduplicated — serves both logo and favicon)
  // Moved before mediaIds collection so their media_ids are included in mediaMap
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

  // Collect all media_ids that need resolution
  const mediaIds = new Set<string>();
  if (businessSettings?.logo_media_id) mediaIds.add(businessSettings.logo_media_id);
  if (businessSettings?.favicon_media_id) mediaIds.add(businessSettings.favicon_media_id);
  (heroSlidesRaw ?? []).forEach((slide) => {
    if (slide.media_id) mediaIds.add(slide.media_id);
  });
  // Add branding_assets media_ids so the logo media is included in mediaMap
  brandingAssetsMap.forEach((ba) => {
    if (ba.media_id) mediaIds.add(ba.media_id);
  });

  // Fetch media assets in a single query
  const mediaMap = new Map<string, MediaAsset>();
  if (mediaIds.size > 0) {
    try {
      const { data: mediaAssets, error } = await supabase
        .from("media_assets")
        .select("id, public_url, alt_text, is_active")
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

  // Resolve logo from branding_assets → media_assets (business_settings.logo_media_id is NULL)
  let logo: MediaAsset | null = null;
  if (branding) {
    const primaryLogoAsset = brandingAssetsMap.get("Primary Logo");
    if (primaryLogoAsset?.media_id) {
      const resolved = resolveMediaForComponent(mediaMap.get(primaryLogoAsset.media_id) ?? null);
      if (resolved) {
        logo = { ...(mediaMap.get(primaryLogoAsset.media_id) as MediaAsset), public_url: resolved.public_url };
      }
    }

    // Fallback: try business_settings.logo_media_id
    if (!logo && businessSettings?.logo_media_id) {
      const resolved = resolveMediaForComponent(mediaMap.get(businessSettings.logo_media_id) ?? null);
      if (resolved) {
        logo = { ...(mediaMap.get(businessSettings.logo_media_id) as MediaAsset), public_url: resolved.public_url };
      }
    }
  }

  // Resolve favicon from the shared branding_assets result
  let favicon: MediaAsset | null = null;
  if (branding) {
    const faviconAsset = brandingAssetsMap.get("Favicon");
    if (faviconAsset?.media_id) {
      const resolved = resolveMediaForComponent(mediaMap.get(faviconAsset.media_id) ?? null);
      if (resolved) {
        favicon = { ...(mediaMap.get(faviconAsset.media_id) as MediaAsset), public_url: resolved.public_url };
      }
    }

    // Fallback: try business_settings.favicon_media_id
    if (!favicon && businessSettings?.favicon_media_id) {
      const resolved = resolveMediaForComponent(mediaMap.get(businessSettings.favicon_media_id) ?? null);
      if (resolved) {
        favicon = { ...(mediaMap.get(businessSettings.favicon_media_id) as MediaAsset), public_url: resolved.public_url };
      }
    }
  }

  // Navigation is already built above from nav_cards (distinguishes card type vs service category)

  // Resolve hero slide media
  const heroSlides: HeroSlide[] = (heroSlidesRaw ?? []).map((slide) => {
    const resolved = resolveMediaForComponent(mediaMap.get(slide.media_id ?? "") ?? null);
    return {
      ...slide,
      media: resolved
        ? { ...(mediaMap.get(slide.media_id ?? "") as MediaAsset), public_url: resolved.public_url }
        : null,
    };
  });

  return {
    business: (businessSettings as BusinessSettings | null) ?? null,
    branding: (branding as Branding | null) ?? null,
    logo,
    favicon,
    navigation,
    heroSlides,
  };
}