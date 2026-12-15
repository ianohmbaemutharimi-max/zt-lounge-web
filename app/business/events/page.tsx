import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { resolvePage } from "@/lib/resolvers/page-resolver";
import { generatePageMetadata } from "@/lib/metadata/generate-metadata";

export async function generateMetadata() {
  return await generatePageMetadata(
    "events",
    "Events | ZT Lounge Meru",
    "Host your next event at ZT Lounge — from private celebrations to corporate gatherings."
  );
}

export default async function EventsPage() {
  const { page, sections } = await resolvePage("events");

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                Events
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                Host your next event at ZT Lounge — from private celebrations to corporate gatherings.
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
      {/* Sections rendered from database */}
      <SectionRenderer sections={sections} page={page} />
    </main>
  );
}
