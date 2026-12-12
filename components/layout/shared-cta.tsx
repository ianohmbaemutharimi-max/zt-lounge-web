import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SharedContent } from "@/types/content.types";

interface SharedCtaProps {
  content: SharedContent;
}

export function SharedCta({ content }: SharedCtaProps) {
  const business = content.business;
  const phone = business?.whatsapp ?? business?.phone ?? "";

  return (
    <section className="px-6 py-16 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
              {content.branding?.brand_name ?? "Visit ZT Lounge"}
            </h2>
        <p className="text-lg mb-8 opacity-90">
          Experience premium dining, VIP cabins, lounge & bar, events, conference facilities, and grooming services.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {phone && (
            <Link
              href={`https://wa.me/${phone.replace(/\s/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="Button-whatsapp"
            >
              <Button>WhatsApp Us</Button>
            </Link>
          )}
          <Link href="/contact" className="text-accent-foreground hover:text-primary/30 transition-colors underline underline-offset-4">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}