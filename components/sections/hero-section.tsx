import Image from "next/image";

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
    <section className="relative bg-charcoal overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative z-10">
            {heading && (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6 tracking-tight">
                {heading}
              </h1>
            )}
            {subtitle && (
              <p className="text-lg md:text-xl text-charcoal/80 mb-10 max-w-lg leading-relaxed">
                {subtitle}
              </p>
            )}
            {ctaText && ctaLink && (
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={ctaLink}
                  className="inline-flex items-center justify-center bg-champagne text-champagne-foreground px-8 py-4 text-sm font-semibold tracking-wider hover:bg-champagne/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2"
                >
                  {ctaText}
                </a>
              </div>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:block relative z-0">
              <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/10">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? "Hero image"}
                  width={900}
                  height={600}
                  className="w-full h-[500px] object-cover object-center"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}