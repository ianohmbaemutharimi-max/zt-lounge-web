import Link from "next/link";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import { getNavTree } from "@/lib/repositories/sections.repository";
import type { NavTreeItem } from "@/types/content.types";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata = {
  title: "Page Not Found | ZT Lounge Meru",
  description: "The page you're looking for doesn't exist. Return to the homepage.",
};

export default async function NotFound() {
  const content = await getSharedContent();
  const navTree: NavTreeItem[] = await getNavTree();

  return (
    <main className="flex-1 flex flex-col">
      <SiteHeader content={content} navTree={navTree} />

      <section className="flex-1 flex flex-col items-center justify-center py-20 px-6 text-center">
        <div className="max-w-xl">
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-champagne mb-6 leading-tight">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4 tracking-tight">
            Page Not Found
          </h2>
          <p className="text-lg text-champagne-foreground mb-10">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
            >
              â† Return Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-medium border border-champagne text-champagne hover:bg-champagne hover:text-champagne-foreground transition-colors font-medium"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter content={content} navTree={navTree} />
    </main>
  );
}