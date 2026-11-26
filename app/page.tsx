import Image from "next/image";
import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getActivePagesWithSections } from "@/lib/repositories/pages.repository";

export default async function Home() {
  const pagesWithSections = await getActivePagesWithSections();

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

  // Get the home page (first active page, or we can specifically look for home)
  const homePage = pagesWithSections.find((p) => p.page.slug === "home")?.page;

  if (!homePage) {
    // Fallback - just show the first page
    const firstPage = pagesWithSections[0];
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                {firstPage.page.name}
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Content from database.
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
      {/* Hero - using shared content for hero slides */}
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
          {/* TODO: Add hero image from hero_slides if needed */}
        </div>
      </section>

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

      {/* Homepage sections from database */}
      <SectionRenderer sections={[]} content={null} />
    </main>
  );
}