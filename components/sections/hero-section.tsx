import Image from "next/image";
import { SharedContent } from "@/types/content.types";

interface HeroSectionProps {
  heading?: string;
  subtitle?: string;
  imageSrc?: string;
  imageAlt?: string;
  ctaText?: string;
  ctaLink?: string;
}

export function HeroSection({ heading, subtitle, imageSrc, imageAlt, ctaText, ctaLink }: HeroSectionProps) {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            {heading && (
              <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight mb-4">
                {heading}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg md:text-xl text-text mb-6">
                {subtitle}
              </p>
            )}
            {imageSrc && (
              <div className="hidden lg:block">
                <div className="rounded-lg overflow-none shadow-md">
                  <Image
                    src={imageSrc}
                    alt={imageAlt ?? "Hero background"}
                    width={800}
                    height={500}
                    className="w-full h-[400px] md:h-[500px] w-full object-cover object-center transition-transform duration-500 ease-out"
                  />
                </div>
              </div>
            )}
          </div>
          <div className="lg:block">
            {ctaText && ctaLink && (
              <div className="flex gap-3">
                <a
                  href={ctaLink}
                  className="rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/10 transition-colors"
                >
                  {ctaText}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}