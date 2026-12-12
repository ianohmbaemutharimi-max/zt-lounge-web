import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { getNavTree } from "@/lib/repositories/sections.repository";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSharedContent();
  
  // Use brand name from database or fallback
  const brandName = content.branding?.brand_name || content.business?.business_name || "ZT Lounge";
  const title = `${brandName} Meru`;
  
  // Use tagline from database or fallback
  const description = content.branding?.tagline || 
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

export default async function RootLayout({
  children,
}: React.PropsWithChildren) {
  const content = await getSharedContent();
  const navTree = await getNavTree();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <head>
        {/* Favicon */}
        {content.favicon?.public_url && (
          <link
            rel="icon"
            href={content.favicon.public_url}
            type="image/png"
          />
        )}
        {content.favicon?.public_url && (
          <link
            rel="apple-touch-icon"
            href={content.favicon.public_url}
          />
        )}
      </head>
      <body className="min-h-full flex flex-col text-foreground antialiased">
        <SiteHeader content={content} navTree={navTree} />
        <main className="flex-1">{children}</main>
        <SiteFooter content={content} navTree={navTree} />
      </body>
    </html>
  );
}
