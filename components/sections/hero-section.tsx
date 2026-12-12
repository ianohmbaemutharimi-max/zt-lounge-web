"use client";

import Image from "next/image";
import type { BaseSectionProps } from "@/types/content.types";
import type { PageSection } from "@/types/content.types";
import { useState, useEffect, useMemo } from "react";

interface HeroSlideData {
  id: string;
  page_id: string;
  badge: string | null;
  title: string | null;
  highlight: string | null;
  subtitle: string | null;
  display_order: number;
  is_active: boolean;
  media_id: string | null;
  alt_text: string | null;
  cta_text: string | null;
  cta_link: string | null;
  buttons: string | null;
  media?: {
    public_url: string | null;
    alt_text: string | null;
  } | null;
  resolved_media_url?: string | null;
  resolved_media_alt?: string | null;
}

interface HeroSectionProps extends BaseSectionProps {
  subtitle?: string;
}

export function HeroSection({ heading, subtitle, imageSrc, imageAlt, ctaText, ctaLink, data, section }: HeroSectionProps & { section?: PageSection }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: HeroSlideData[] = useMemo(() => {
    if (!data || !Array.isArray(data)) return [];
    return data.map((item) => {
      const d = item as Record<string, unknown>;
      return {
        id: (d.id ?? "") as string,
        page_id: (d.page_id ?? "") as string,
        badge: (d.badge ?? null) as string | null,
        title: (d.title ?? null) as string | null,
        highlight: (d.highlight ?? null) as string | null,
        subtitle: (d.subtitle ?? null) as string | null,
        display_order: (Number(d.display_order) ?? 0) as number,
        is_active: Boolean(d.is_active) as boolean,
        media_id: (d.media_id ?? null) as string | null,
        alt_text: (d.alt_text ?? null) as string | null,
        cta_text: (d.cta_text ?? null) as string | null,
        cta_link: (d.cta_link ?? null) as string | null,
        buttons: (d.buttons ?? null) as string | null,
        media: (d.media ?? null) as { public_url: string | null; alt_text: string | null } | null,
        resolved_media_url: (d.resolved_media_url ?? null) as string | null,
        resolved_media_alt: (d.resolved_media_alt ?? null) as string | null,
      };
    });
  }, [data]);

  const singleSlideMode = !slides.length && (heading || imageSrc || ctaText);

  const slideCount = slides.length > 0 ? slides.length : singleSlideMode ? 1 : 0;

  useEffect(() => {
    if (slideCount > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slideCount);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [slideCount]);

  const activeSlide = slides[currentSlide] ?? null;

  const resolveImage = (s: HeroSlideData | null) => {
    if (!s) return { url: imageSrc ?? undefined, alt: imageAlt ?? "Hero image" };
    return {
      url: s.resolved_media_url ?? (s.media?.public_url ?? undefined),
      alt: s.resolved_media_alt ?? s.alt_text ?? "Hero image",
    };
  };

  const { url, alt } = resolveImage(activeSlide ?? null);

  const slideTitle = singleSlideMode ? heading : activeSlide?.title ?? heading ?? undefined;
  const slideSubtitle = singleSlideMode ? subtitle : activeSlide?.subtitle ?? subtitle ?? undefined;
  const slideCtaText = singleSlideMode ? ctaText : activeSlide?.cta_text ?? ctaText ?? undefined;
  const slideCtaLink = singleSlideMode ? ctaLink : activeSlide?.cta_link ?? ctaLink ?? undefined;

  return (
    <section className="relative bg-charcoal overflow-hidden" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      {slideCount > 1 && (
        <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />
      )}
      <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative z-10">
            {slideCount > 1 && (
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xs font-mono text-champagne font-medium tracking-wider">
                  {String(currentSlide + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-foreground/40">/</span>
                <span className="text-xs font-mono text-foreground font-medium tracking-wider">
                  {String(slideCount).padStart(2, "0")}
                </span>
              </div>
            )}
            {slideTitle && (
              <h1 className="heading-display !text-[clamp(3rem,8vw,7rem)] font-light mb-6 tracking-tight text-foreground anim-fade-up">
                {slideTitle}
                <br />
                {slideSubtitle && (
                  <span className="text-italic-accent block mt-4 text-[clamp(1.25rem,3vw,2.5rem)]">
                    {slideSubtitle}
                  </span>
                )}
              </h1>
            )}
            {slideSubtitle && !slideTitle && (
              <p className="text-xl-body mt-6 mb-10 max-w-lg anim-fade-up delay-100">
                {slideSubtitle}
              </p>
            )}
            {slideCtaText && slideCtaLink && (
              <div className="flex flex-wrap items-center gap-4 anim-fade-up delay-200">
                <a
                  href={slideCtaLink}
                  className="btn btn-gold btn-lg"
                >
                  {slideCtaText}
                </a>
                {slideCtaLink && (
                  <a
                    href="/contact"
                    className="btn btn-outline btn-lg"
                  >
                    Contact Us
                  </a>
                )}
              </div>
            )}
          </div>
          {url && (
            <div className="hidden lg:block relative z-0">
              <div className="relative rounded-lg overflow-hidden border border-border/60 shadow-lg shadow-champagne/10 img-zoom group">
                <Image
                  src={url}
                  alt={alt}
                  width={900}
                  height={600}
                  className="w-full h-[500px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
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