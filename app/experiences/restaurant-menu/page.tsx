import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { resolvePage } from "@/lib/resolvers/page-resolver";
import { generatePageMetadata } from "@/lib/metadata/generate-metadata";

export async function generateMetadata() {
  return await generatePageMetadata(
    "restaurant-menu",
    "Restaurant Menu | ZT Lounge Meru",
    "Explore our culinary offerings and menu at ZT Lounge Meru. Experience fine dining with a selection of exquisite dishes."
  );
}

export default async function RestaurantMenuPage() {
  const { page, sections } = await resolvePage("restaurant-menu");

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                Restaurant Menu
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Menu currently unavailable
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/experiences/restaurant"
                  className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Restaurant Page
                </Link>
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
      {/* Restaurant Menu Sections from database */}
      <SectionRenderer sections={sections} page={page} />
    </main>
  );
}

