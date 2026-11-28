import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getActivePagesWithSections } from "@/lib/repositories/pages.repository";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";

export default async function Home() {
  const [pagesWithSections, content] = await Promise.all([
    getActivePagesWithSections(),
    getSharedContent(),
  ]);

  if (!pagesWithSections || pagesWithSections.length === 0) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                ZT Lounge Meru
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Premium dining, VIP cabins, lounge & bar, events, conference facilities, and grooming services.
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

  // Get the home page sections
  const homePageData = pagesWithSections.find((p) => p.page.slug === "home");

  if (!homePageData) {
    // Fallback - show experiences overview only
    return (
      <main className="flex-1 pb-12">
        {/* Experiences Overview - using database pages */}
        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4">
            <h3 className="text-3xl font-bold text-primary mb-8 text-center">Our Experiences</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pagesWithSections.map((pageData) => {
                const slug = pageData.page.slug;
                const pageName = pageData.page.name;

                // Map slugs to routes
                const routeMap: Record<string, string> = {
                  home: "/",
                  restaurant: "/experiences/restaurant",
                  lounge: "/experiences/lounge",
                  vip: "/experiences/vip",
                  events: "/business/events",
                  conference: "/business/conference",
                  "grooming-care": "/business/grooming-care",
                  gallery: "/gallery",
                  contact: "/contact",
                };

                const route = routeMap[slug] || "/";

                return (
                  <Link
                    key={pageData.page.id}
                    href={route}
                    className="rounded-lg border border-border p-6 hover:border-primary transition-colors"
                  >
                    <h4 className="text-xl font-semibold text-primary mb-2">
                      {pageName}
                    </h4>
                    <p className="text-text text-sm">
                      {pageData.sections.length > 0 ? "View details" : "Experience page"}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 pb-12">
      {/* Homepage sections from database */}
      <SectionRenderer sections={homePageData.sections} content={content} />

      {/* Experiences Overview - using database pages */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">Our Experiences</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pagesWithSections.map((pageData) => {
              const slug = pageData.page.slug;
              const pageName = pageData.page.name;

              // Map slugs to routes
              const routeMap: Record<string, string> = {
                home: "/",
                restaurant: "/experiences/restaurant",
                lounge: "/experiences/lounge",
                vip: "/experiences/vip",
                events: "/business/events",
                conference: "/business/conference",
                "grooming-care": "/business/grooming-care",
                gallery: "/gallery",
                contact: "/contact",
              };

              const route = routeMap[slug] || "/";

              return (
                <Link
                  key={pageData.page.id}
                  href={route}
                  className="rounded-lg border border-border p-6 hover:border-primary transition-colors"
                >
                  <h4 className="text-xl font-semibold text-primary mb-2">
                    {pageName}
                  </h4>
                  <p className="text-text text-sm">
                    {pageData.sections.length > 0 ? "View details" : "Experience page"}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
