import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import { resolvePage } from "@/lib/resolvers/page-resolver";
import type { Metadata } from "next";

export async function generatePageMetadata(
  pageKey: string,
  customTitle?: string,
  customDescription?: string
): Promise<Metadata> {
  const content = await getSharedContent();
  
  // Use brand name from database or fallback
  const brandName = content.branding?.brand_name || content.business?.business_name || "ZT Lounge";
  const page = (await resolvePage(pageKey)).page;
  
  // Use custom title or generate from page name
  const title = customTitle || `${page?.name || pageKey} | ${brandName}`;
  
  // Use custom description or fallback to database values
  const description = customDescription || 
                     content.branding?.tagline || 
                     content.business?.tagline || 
                     "Premium Dining • VIP Cabins • Lounge & Bar • Events • Conference • Auto Spa";
  
  return {
    title,
    description,
    icons: {
      icon: content.favicon?.public_url || "/favicon.ico",
      shortcut: content.favicon?.public_url || "/favicon.ico",
      apple: content.favicon?.public_url || "/apple-touch-icon.png",
    },
    openGraph: {
      title,
      description,
      siteName: brandName,
      images: content.logo ? [
        {
          url: content.logo.public_url!,
          width: 1200,
          height: 630,
          alt: brandName,
        }
      ] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: content.logo ? [content.logo.public_url!] : [],
    },
  };
}