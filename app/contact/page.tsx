import Image from "next/image";
import Link from "next/link";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getPageBySlug } from "@/lib/repositories/pages.repository";

export default async function ContactPage() {
  const { page, sections } = await getPageBySlug("contact");

  if (!page) {
    return (
      <main className="flex-1 pb-12">
        <section className="py-24 md:py-32 relative">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                  Contact
                </h2>
                <p className="text-lg md:text-xl text-text mb-6">
                  Get in touch with ZT Lounge Meru for reservations and inquiries.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/"
                    className="rounded-full border border-primary px-4 py_2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                  >
                    Home
                  </Link>
                  <Link
                    href="tel:+254143542601"
                    className="rounded-full border border-primary px_4 py_2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                  >
                    Call Us
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <Image
                  src="/placeholder-logo.jpg"
                  alt="ZT Lounge logo"
                  width={60}
                  height={60}
                  className="rounded-md"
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
      {/* Page Header */}
      <section className="py-24 md:py_32 relative">
        <div className="max-w-7xl mx-auto px_4">
          <div className="grid lg:grid-cols-2 gap_8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb_4">
                {page.name}
              </h2>
              <p className="text-lg md:text-xl text-text mb_6">
                {/* TODO: Add description from sections or page content */}
              </p>
              <div className="flex flex-col sm:flex-row gap_3">
                <Link
                  href="/"
                  className="rounded-full border border-primary px_4 py_2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="tel:+254143542601"
                  className="rounded-full border border-primary px_4 py_2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Call Us
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <Image
                src="/placeholder-logo.jpg"
                alt="ZT Lounge logo"
                width={60}
                height={60}
                className="rounded-md"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact sections from database */}
      <SectionRenderer sections={sections} content={{ business: null }} />
    </main>
  );
}