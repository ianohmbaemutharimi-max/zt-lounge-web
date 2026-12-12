import Link from "next/link";
import Image from "next/image";
import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import type { SharedContent, BaseSectionProps } from "@/types/content.types";

interface ContactCtaSectionProps extends BaseSectionProps {
  content?: SharedContent | null;
}

export async function ContactCtaSection({ content: contentProp, imageSrc, imageAlt }: ContactCtaSectionProps) {
  const content = contentProp ?? (await getSharedContent());
  const business = content?.business ?? null;
  const address = business?.address ?? "Meru, Kenya";

  return (
    <section className="py-20 bg-charcoal overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary-foreground mb-6 tracking-tight">
              Visit ZT Lounge
            </h3>
            <p className="text-charcoal/90 mb-8 max-w-lg leading-relaxed">
              Experience premium dining, VIP cabins, lounge & bar, events, conference facilities, and grooming services.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-champagne text-champagne-foreground px-8 py-4 text-sm font-semibold tracking-wider hover:bg-champagne/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
            >
              Contact Us
            </Link>
          </div>
          <div className="hidden lg:block relative z-0">
            {imageSrc ? (
              <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/20">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? "Lounge interior"}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover object-center"
                />
              </div>
            ) : (
              <p className="text-charcoal/60 text-sm">{address}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

