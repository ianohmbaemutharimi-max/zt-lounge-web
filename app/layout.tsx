import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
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

export const metadata: Metadata = {
  title: "ZT Lounge Meru",
  description: "Premium Dining • VIP Cabins • Lounge & Bar • Events • Conference • Auto Spa",
};

export default async function RootLayout({
  children,
}: React.PropsWithChildren) {
  const content = await getSharedContent();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-foreground antialiased">
        <SiteHeader content={content} />
        <main className="flex-1">{children}</main>
        <SiteFooter content={content} />
      </body>
    </html>
  );
}
