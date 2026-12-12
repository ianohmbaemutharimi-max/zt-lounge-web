import { MediaAsset } from "@/types/content.types";

/**
 * Typed result of media resolution. Distinguishes database media metadata
 * from runtime-computed URL information.
 */
export interface MediaResolutionResult {
  media: MediaAsset | null;
  publicUrl: string | null;
  error: string | null;
}

/**
 * Resolves a media asset record to a validated public URL.
 * Returns a resolution result containing the media metadata, computed URL,
 * and any error information.
 *
 * Never silently returns null — always provides error context.
 */
export function resolveMedia(media: MediaAsset | null): MediaResolutionResult {
  if (!media) {
    return { media: null, publicUrl: null, error: "Media asset is null" };
  }

  if (!media.is_active) {
    return { media, publicUrl: null, error: "Media asset is not active" };
  }

  if (!media.public_url) {
    return { media, publicUrl: null, error: "Media asset has no public_url" };
  }

  try {
    // Validate the URL
    new URL(media.public_url);

    return { media, publicUrl: media.public_url, error: null };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return { media, publicUrl: null, error: `URL validation failed: ${message}` };
  }
}

/**
 * Returns the public URL of a media asset, or null if unresolved.
 */
export function resolveMediaUrl(media: MediaAsset | null): string | null {
  const resolved = resolveMedia(media);
  return resolved.publicUrl;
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

/**
 * Returns a resolved media object (database metadata + computed URL) or null.
 * This is the legacy-compatible wrapper for components expecting
 * { public_url: string | null; alt_text: string | null } | null.
 */
export function resolveMediaForComponent(media: MediaAsset | null): {
  public_url: string | null;
  alt_text: string | null;
} | null {
  const result = resolveMedia(media);
  if (!result.media || !result.publicUrl) return null;
  return {
    public_url: result.publicUrl,
    alt_text: result.media.alt_text ?? null,
  };
}