import Link from "next/link";
import Image from "next/image";
import { SharedContent } from "@/types/content.types";

interface IntroductionSectionProps {
  heading?: string;
  body?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export function IntroductionSection({ heading, body, imageSrc, imageAlt }: IntroductionSectionProps) {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            {heading && (
              <h3 className="text-3xl font-bold text-primary mb-6">{heading}</h3>
            )}
            {body && (
              <p className="text-lg text-text leading-relaxed mb-6">{body}</p>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:block">
              <div className="rounded-lg overflow-hidden shadow-md">
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? ""}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
