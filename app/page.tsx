import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getActivePagesWithSections } from "@/lib/repositories/pages.repository";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";

import { getPromotionsForHomepage } from "@/lib/repositories/pages.repository";
import { getMembershipPlans } from "@/lib/repositories/pages.repository";
import { IntroductionSection } from "@/components/sections/introduction-section";
import { NavCardsSection } from "@/components/sections/nav-cards-section";
import { InfoCardsSection } from "@/components/sections/info-cards-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { MembershipTeaser } from "@/components/sections/membership-teaser";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { LocationSection } from "@/components/sections/location-section";

export default async function Home() {
  const [pagesWithSections, content, homepagePromotions, membershipPlans] = await Promise.all([
    getActivePagesWithSections(),
    getSharedContent(),
    getPromotionsForHomepage(),
    getMembershipPlans(),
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

  {homepagePromotions.length > 0 ? (
  <section className="py-8 bg-primary/10 border-b border-primary/20">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl font-bold text-primary mb-4">
            {homepagePromotions[0].title}
          </h2>
          {homepagePromotions[0].subtitle && (
            <p className="text-text mb-6">
              {homepagePromotions[0].subtitle}
            </p>
          )}
          {homepagePromotions[0].ctaText && homepagePromotions[0].ctaLink && (
            <a
              href={homepagePromotions[0].ctaLink}
              className="inline-block rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
            >
              {homepagePromotions[0].ctaText}
            </a>
          )}
        </div>
        {/* Show up to 3 more promotions in a row */}
        <div className="lg:grid lg:grid-cols-3 gap-4">
          {homepagePromotions.slice(1).map((promo) => (
            <div key={promo.id} className="border rounded-lg p-4 hover:border-primary transition-colors">
              <h4 className="text-sm font-medium text-primary mb-2">
                {promo.title}
              </h4>
              {promo.discount_percent && (
                <p className="text-sm text-text/60 mb-2">
                  {promo.discount_percent}% off
                </p>
              )}
              {promo.ctaText && (
                <a
                  href={promo.ctaLink ?? "#"}
                  className="text-primary underline hover:text-primary/90 transition-colors text-sm"
                >
                  {promo.ctaText}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
): null

  {/* Membership Plans Teaser */}
  {membershipPlans.length > 0 && (
    <MembershipTeaser plans={membershipPlans} />
  )}

    <main className="flex-1 pb-12">
      {/* Homepage sections from database */}
      <SectionRenderer sections={homePageData.sections as any} content={content} />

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
}
}
