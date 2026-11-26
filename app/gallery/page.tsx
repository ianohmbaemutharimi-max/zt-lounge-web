import Image from "next/image";
import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getPageBySlug } from "@/lib/repositories/pages.repository";

export default async function GalleryPage() {
  const { page, sections } = await getPageBySlug("gallery");

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                  Gallery
                </h2>
                <p className="text-lg md:text-xl text-text mb-6">
                  ZT Lounge gallery of events and spaces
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
              <div className="hidden lg:block">
                <Image
                  src="/placeholder-gallery.jpg"
                  alt="ZT Lounge gallery"
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                />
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

      {/* Gallery sections rendered from database */}
      <SectionRenderer sections={sections} content={null} />
    </main>
  );
}