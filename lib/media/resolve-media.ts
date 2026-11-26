import { MediaAsset } from "@/types/content.types";

const ALLOWED_MEDIA_HOST = "jczwilrysvnhcjzjztbi.supabase.co";

/**
 * Resolves a media asset record to a validated public URL.
 * Returns null if the asset is missing, inactive, or has an invalid/disallowed URL.
 */
export function resolveMedia(media: MediaAsset | null): MediaAsset | null {
  if (!media) return null;
  if (!media.is_active) return null;

  try {
    const url = new URL(media.public_url);
    if (url.hostname !== ALLOWED_MEDIA_HOST) {
      return null;
    }
    return media;
  } catch {
    return null;
  }
}

/**
 * Returns the public URL of a media asset, or null if unresolved.
 */
export function resolveMediaUrl(media: MediaAsset | null): string | null {
  const resolved = resolveMedia(media);
  return resolved?.public_url ?? null;
}

/**
 * Returns the alt text of a media asset, or a fallback string.
 */
export function resolveMediaAltText(
  media: MediaAsset | null,
  fallback: string = "Image"
): string {
  return media?.alt_text ?? fallback;
}