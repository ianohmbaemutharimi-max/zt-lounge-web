
"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { BaseSectionProps } from "@/types/content.types";

export interface HeroCTA {
  label: string;
  href: string;
}

/** Presentation shape consumed by the slider. */
export interface HeroSlide {
  id: string;
  eyebrow?: string | null;
  title: string;
  description?: string | null;
  /** Null when `hero_slides.media_id` has no resolvable active media asset. */
  imageUrl: string | null;
  imageAlt: string;
  primaryCta?: HeroCTA | null;
  secondaryCta?: HeroCTA | null;
}

/**
 * Row shape returned by `loadSectionData()` for the `hero` section type.
 * `section_types.hero` is column-scoped on `hero_slides` (scope_column = page_id),
 * so the resolver delivers an array of `hero_slides` rows via the `data` prop.
 * `resolved_media_url` / `resolved_media_alt` are attached by the repository.
 */
interface HeroSlideRow {
  id?: unknown;
  badge?: unknown;
  title?: unknown;
  highlight?: unknown;
  subtitle?: unknown;
  alt_text?: unknown;
  cta_text?: unknown;
  cta_link?: unknown;
  buttons?: unknown;
  resolved_media_url?: unknown;
  resolved_media_alt?: unknown;
  media?: { public_url?: unknown; alt_text?: unknown } | null;
}

interface HeroCtaButton {
  text?: unknown;
  label?: unknown;
  href?: unknown;
  style?: unknown;
}

function asText(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : null;
}

/** `hero_slides.buttons` is a JSON-encoded array of { text, href, style }. */
function parseCtaButtons(raw: unknown): HeroCtaButton[] {
  if (typeof raw !== "string" || raw.trim().length === 0) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as HeroCtaButton[]) : [];
  } catch {
    return [];
  }
}

function toCta(button: HeroCtaButton): HeroCTA | null {
  const label = asText(button.text) ?? asText(button.label);
  const href = asText(button.href);
  if (!label || !href) return null;
  return { label, href };
}

/**
 * Maps `hero_slides` rows to the slider's presentation model.
 * Field usage follows the database semantics:
 *   badge   -> eyebrow,   title -> title,   subtitle -> description
 * `highlight` / `cta_text` / `cta_link` act as fallbacks when the primary
 * column is empty, so no published row is silently dropped.
 */
export function mapHeroSlides(raw: unknown): HeroSlide[] {
  if (!Array.isArray(raw)) return [];

  return raw.flatMap((item, index) => {
    if (!item || typeof item !== "object") return [];
    const row = item as HeroSlideRow;

    const title = asText(row.title) ?? asText(row.highlight);
    if (!title) return [];

    const description =
      asText(row.subtitle) ?? (asText(row.title) ? asText(row.highlight) : null);

    const imageUrl =
      asText(row.resolved_media_url) ??
      asText(row.media?.public_url) ??
      null;

    const imageAlt =
      asText(row.resolved_media_alt) ??
      asText(row.media?.alt_text) ??
      asText(row.alt_text) ??
      title;

    const buttons = parseCtaButtons(row.buttons);
    const primaryCta =
      buttons.map(toCta).find((cta) => cta !== null) ??
      (() => {
        const label = asText(row.cta_text);
        const href = asText(row.cta_link);
        return label && href ? { label, href } : null;
      })();

    const secondaryCta =
      buttons.length > 1 ? toCta(buttons[1]) : null;

    return [
      {
        id: asText(row.id) ?? `hero-slide-${index}`,
        eyebrow: asText(row.badge),
        title,
        description,
        imageUrl,
        imageAlt,
        primaryCta,
        secondaryCta,
      },
    ];
  });
}

interface HeroSectionProps extends BaseSectionProps {
  /** Optional pre-mapped slides. Falls back to mapping the resolver's `data`. */
  slides?: HeroSlide[];
  className?: string;
}

export function HeroSection({
  slides,
  data,
  className = "",
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const resolvedSlides = useMemo<HeroSlide[]>(
    () => (slides && slides.length > 0 ? slides : mapHeroSlides(data)),
    [slides, data]
  );

  if (!resolvedSlides.length) {
    return null;
  }

  const activeSlide = resolvedSlides[activeIndex];

  if (!activeSlide) {
    return null;
  }

  const hasMultipleSlides = resolvedSlides.length > 1;

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? resolvedSlides.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === resolvedSlides.length - 1 ? 0 : current + 1
    );
  };

  return (
    <section
      aria-label="ZT Lounge featured experiences"
      className={`relative isolate flex min-h-[680px] h-[100svh] max-h-[1000px] w-full overflow-hidden bg-[#171816] text-white ${className}`}
    >
      {/* Background image */}
      {resolvedSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
            index === activeIndex
              ? "z-0 opacity-100"
              : "pointer-events-none z-[-1] opacity-0"
          }`}
          aria-hidden={index !== activeIndex}
        >
          {slide.imageUrl && (
            <Image
              src={slide.imageUrl}
              alt={slide.imageAlt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          )}
        </div>
      ))}

      {/* Cinematic overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-black/25"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#10120F]/90 via-[#10120F]/55 to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#10120F]/75 via-transparent to-[#10120F]/20"
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-end px-6 pb-28 pt-36 sm:px-10 sm:pb-32 lg:px-20 lg:pb-36">
        <div
          key={activeSlide.id}
          className="max-w-4xl animate-in fade-in duration-700 motion-reduce:animate-none"
        >
          {activeSlide.eyebrow && (
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#C6A875]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D8BD91] sm:text-xs">
                {activeSlide.eyebrow}
              </p>
            </div>
          )}

          <h1 className="max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-[-0.04em] text-[#FBF9F5] sm:text-6xl md:text-7xl lg:text-[88px]">
            {activeSlide.title}
          </h1>

          {activeSlide.description && (
            <p className="mt-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
              {activeSlide.description}
            </p>
          )}

          {/* Database-driven CTA links */}
          {(activeSlide.primaryCta ||
            activeSlide.secondaryCta) && (
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              {activeSlide.primaryCta && (
                <Link
                  href={activeSlide.primaryCta.href}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C6A875] px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171816] transition-colors duration-300 hover:bg-[#D8BD91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A875]"
                >
                  {activeSlide.primaryCta.label}
                  <span aria-hidden="true" className="ml-5 text-lg">
                    →
                  </span>
                </Link>
              )}

              {activeSlide.secondaryCta && (
                <Link
                  href={activeSlide.secondaryCta.href}
                  className="inline-flex min-h-14 items-center justify-center border border-white/50 px-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[#C6A875] hover:text-[#D8BD91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A875]"
                >
                  {activeSlide.secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Bottom controls */}
        <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between sm:bottom-10 sm:left-10 sm:right-10 lg:left-20 lg:right-20">
          {/* Slide indicators */}
          <div className="flex items-center gap-3">
            {resolvedSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show slide ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                className={`h-[3px] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A875] ${
                  index === activeIndex
                    ? "w-12 bg-[#C6A875]"
                    : "w-6 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Previous / next controls */}
          {hasMultipleSlides && (
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous hero slide"
                className="flex h-11 w-11 items-center justify-center border border-white/35 text-white transition-colors hover:border-[#C6A875] hover:text-[#D8BD91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A875]"
              >
                <span aria-hidden="true" className="text-xl">
                  ←
                </span>
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next hero slide"
                className="flex h-11 w-11 items-center justify-center border border-white/35 text-white transition-colors hover:border-[#C6A875] hover:text-[#D8BD91] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A875]"
              >
                <span aria-hidden="true" className="text-xl">
                  →
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Screen-reader slide status */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {activeIndex + 1} of {resolvedSlides.length}: {activeSlide.title}
      </p>
    </section>
  );
}