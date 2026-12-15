import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { resolvePage } from "@/lib/resolvers/page-resolver";
import { generatePageMetadata } from "@/lib/metadata/generate-metadata";


export async function generateMetadata() {
  return await generatePageMetadata(
    "home",
    "ZT Lounge Meru | Premium Dining, VIP Cabins & Events",
    "Premium dining, VIP cabins, lounge & bar, events, conference facilities, and grooming services in Meru."
  );
}

export default async function Home() {
  // Resolve home page content using the canonical pipeline
  const pageData = await resolvePage("home");

  if (!pageData.page || !pageData.sections || pageData.sections.length === 0) {
    // Fallback UI if no page data is found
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

  return (
    <main className="flex-1 pb-12">
      {/* Render page content using the canonical sections pipeline */}
      <SectionRenderer sections={pageData.sections} page={pageData.page} />
    </main>
  );
}