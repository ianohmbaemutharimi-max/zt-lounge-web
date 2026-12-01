import Image from "next/image";

interface IntroductionSectionProps {
  heading?: string;
  body?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function IntroductionSection({ heading, body, imageSrc, imageAlt }: IntroductionSectionProps) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            {heading && (
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-6 tracking-tight">
                {heading}
              </h2>
            )}
            {body && (
              <p className="text-lg text-charcoal/90 leading-relaxed mb-8">
                {body}
              </p>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:block relative z-0">
              <div className="relative rounded-sm overflow-hidden border border-border/60 shadow-lg shadow-champagne/10">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? ""}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover object-center"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
