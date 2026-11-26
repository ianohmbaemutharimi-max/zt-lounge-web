import Link from "next/link";
import Image from "next/image";
import { SharedContent } from "@/types/content.types";

interface ContactCtaSectionProps {
  content: SharedContent | null;
  imageSrc?: string;
  imageAlt?: string;
}

export function ContactCtaSection({ content, imageSrc, imageAlt }: ContactCtaSectionProps) {
  const business = content?.business ?? null;
  const address = business?.address ?? "Meru, Kenya";

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">Visit ZT Lounge</h3>
            <p className="text-lg mb-6">
              Experience premium dining, VIP cabins, lounge & bar, events, conference facilities, and grooming services.
            </p>
            <Link
              href="/contact"
              className="rounded-full border border-primary-foreground px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <div className="hidden lg:block">
            {imageSrc ? (
              <div className="rounded-lg overflow-hidden shadow-md">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? "Lounge interior"}
                  width={400}
                  height={192}
                  className="w-1/2 h-48 object-cover"
                />
              </div>
            ) : (
              <p className="text-primary-foreground/70 text-sm">{address}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

