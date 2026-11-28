import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { getPageBySlug } from "@/lib/repositories/pages.repository";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";

export default async function ContactPage() {
  const { page, sections } = await getPageBySlug("contact");
  if (!page) notFound();
  const sharedContent = await getSharedContent();

  return (
    <main className="flex-1 pb-12">
      <section className="py-24 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                {page.name}
              </h2>
              <p className="text-lg md:text-xl text-text mb-6">
                {sharedContent.business?.about_text || "Get in touch with ZT Lounge Meru for reservations and inquiries."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/"
                  className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href={`tel:${sharedContent.business?.phone || '+254 143 542 601'}`}
                  className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  Call Us
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              {sharedContent.logo ? (
                <Image
                  src={sharedContent.logo.public_url}
                  alt="ZT Lounge logo"
                  width={60}
                  height={60}
                  className="rounded-md"
                />
              ) : (
                <Image
                  src="/placeholder-logo.jpg"
                  alt="ZT Lounge logo"
                  width={60}
                  height={60}
                  className="rounded-md"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <SectionRenderer sections={sections} content={sharedContent} />
    </main>
  );
}
