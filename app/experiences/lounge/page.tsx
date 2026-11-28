import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getPageBySlug } from "@/lib/repositories/pages.repository";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";

export default async function LoungePage() {
  const { page, sections } = await getPageBySlug("lounge");
  const sharedContent = await getSharedContent();

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                Lounge & Bar
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Premium cocktails and fine wines in an elegant setting
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 pb-12">
      <section className="flex-1 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
              {page.name}
            </h2>
            <p className="text-lg md:text-xl text-text mb-6">
              {/* TODO: Add intro body from sections or page content */}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Sections rendered from database */}
        <SectionRenderer sections={sections} content={null} />
      </section>
    </main>
  );
}
