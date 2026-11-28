"use client";

import React from "react";
import { PageSectionWithType, SharedContent } from "@/types/content.types";
import { ContactCtaSection } from "./contact-cta-section";
import { TestimonialsSection } from "./testimonials-section";
import { IntroductionSection } from "./introduction-section";
import { FeaturedServicesSection } from "./featured-services-section";
import { HeroSection } from "./hero-section";
import { ExperienceCardsSection } from "./experience-cards-section";
import { InfoCardsSection } from "./info-cards-section";
import { NavCardsSection } from "./nav-cards-section";
import { MenuListSection } from "./menu-list-section";
import { PromotionsSection } from "./promotions-section";

interface InfoCardLike {
  id: string;
  page_id: string;
  title: string | null;
  content: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
}

interface NavCardLike {
  id: string;
  page_id: string;
  name: string | null;
  slug: string | null;
  href: string | null;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
}

interface MenuItemLike {
  id: string;
  page_id: string;
  category_id: string | null;
  service_card_type_id: string;
  name: string;
  description: string | null;
  tag: string | null;
  icon: string | null;
  href: string;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
}

interface PromotionLike {
  id: string;
  page_id: string;
  title: string | null;
  subtitle: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
}

interface SectionRendererProps {
  sections: PageSectionWithType[];
  content: SharedContent | null;
}

export function SectionRenderer({ sections, content }: SectionRendererProps) {
  // Effective visibility: section is_active from database record.
  const visibleSections = sections
    .filter((s) => s.section.is_active)
    .sort((a, b) => a.section.display_order - b.section.display_order);

  return (
    <>
      {visibleSections.map((sectionEntry) => {
        const section = sectionEntry.section;
        switch (section.section_type) {
          case "contact_info":
            return (
              <ContactCtaSection
                key={section.id}
                content={content}
                imageSrc={section.config?.imageSrc as string | undefined}
                imageAlt={section.config?.imageAlt as string | undefined}
              />
            );
          case "testimonials":
            return <TestimonialsSection key={section.id} />;
          case "about":
            return (
              <IntroductionSection
                key={section.id}
                heading={section.config?.heading as string | undefined}
                body={section.config?.body as string | undefined}
                imageSrc={section.config?.imageSrc as string | undefined}
                imageAlt={section.config?.imageAlt as string | undefined}
              />
            );
          case "features":
            return (
              <FeaturedServicesSection
                key={section.id}
                heading={section.config?.heading as string | undefined}
                body={section.config?.body as string | undefined}
                services={(
                  section.config?.services as
                    | { title: string; description: string }[]
                    | undefined
                ) ?? []}
              />
            );
          case "hero":
            return (
              <HeroSection
                key={section.id}
                heading={section.config?.heading as string | undefined}
                subtitle={section.config?.subtitle as string | undefined}
                imageSrc={section.config?.imageSrc as string | undefined}
                imageAlt={section.config?.imageAlt as string | undefined}
                ctaText={section.config?.ctaText as string | undefined}
                ctaLink={section.config?.ctaLink as string | undefined}
              />
            );
          case "experience-cards":
            return (
              <ExperienceCardsSection
                key={section.id}
                cards={section.config?.cards as { title: string; description: string }[] ?? []}
              />
            );
          case "info_cards":
            return (
              <InfoCardsSection
                key={section.id}
                cards={section.config?.cards as unknown as InfoCardLike[] ?? []}
              />
            );
          case "nav_cards":
            return (
              <NavCardsSection
                key={section.id}
                cards={section.config?.cards as unknown as NavCardLike[] ?? []}
              />
            );
          case "menu":
            return (
              <MenuListSection
                key={section.id}
                items={section.config?.items as unknown as MenuItemLike[] ?? []}
              />
            );
          case "promotions":
            return (
              <PromotionsSection
                key={section.id}
                promotions={section.config?.promotions as unknown as PromotionLike[] ?? []}
              />
            );
          default:
            // Unknown or unsupported section definition — render nothing
            // so that a misconfigured section never crashes the page.
            // eslint-disable-next-line no-console
            if (process.env.NODE_ENV !== "production") {
              console.warn(`SectionRenderer: unhandled section type "${section.section_type}"`);
            }
            return null;
            // Unknown or unsupported section definition — render nothing
            // so that a misconfigured section never crashes the page.
            return null;
        }
      })}
    </>
  );
}
