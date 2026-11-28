import Image from "next/image";
import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { MenuSystem } from "@/components/restaurant/menu/menu-system";
import { getPageBySlug } from "@/lib/repositories/pages.repository";

export default async function RestaurantPage() {
  const { page, sections } = await getPageBySlug("restaurant");

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                Restaurant
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Premium Dining Experience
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
      {/* Page Hero */}
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
              {page.name}
            </h2>
            <p className="text-lg md:text-xl text-text mb-6">
              {/* TODO: Add hero subtitle from sections or page content */}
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
          {/* TODO: Add hero image from sections or hero_slides if needed */}
        </div>
      </section>

      {/* Restaurant Introduction */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-medium text-primary mb-4">
                {page.name}
              </h3>
              <p className="text-lg text-text leading-relaxed mb-6">
                {/* TODO: Add description from sections or page content */}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-sm"><strong>Phone:</strong> +254 143 542 601</p></div>
                <div>
                  <p className="text-sm">
                    <a href="mailto:ztloungemeru@gmail.com" className="hover:text-primary transition-colors">
                      ztloungemeru@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="rounded-lg overflow-hidden shadow-md">
                <Image src="/placeholder-restaurant.jpg" alt="Restaurant interior" width={600} height={192} className="w-full h-48 object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <MenuSystem initialCategory="All" />

      {/* Sections rendered from database */}
      <SectionRenderer sections={sections} content={null} />
    </main>
  );
}
