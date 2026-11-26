"use client";

import React from "react";
import { PageSectionConfig } from "@/types/section.types";
import { SharedContent } from "@/types/content.types";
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

interface SectionRendererProps {
  sections: PageSectionConfig["sections"];
  content: SharedContent | null;
}

export function SectionRenderer({ sections, content }: SectionRendererProps) {
  // Effective visibility: section enabled in page config.
  // All visibility is code-based; there is no separate global toggle.
  const visibleSections = sections
    .filter((s) => s.enabled)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {visibleSections.map((sectionConfig) => {
        switch (sectionConfig.id) {
          case "contact-cta":
            return (
              <ContactCtaSection
                key={sectionConfig.id}
                content={content}
                imageSrc={sectionConfig.config?.imageSrc as string | undefined}
                imageAlt={sectionConfig.config?.imageAlt as string | undefined}
              />
            );
          case "testimonials":
            return <TestimonialsSection key={sectionConfig.id} />;
          case "introduction":
            return (
              <IntroductionSection
                key={sectionConfig.id}
                heading={sectionConfig.config?.heading as string | undefined}
                body={sectionConfig.config?.body as string | undefined}
                imageSrc={sectionConfig.config?.imageSrc as string | undefined}
                imageAlt={sectionConfig.config?.imageAlt as string | undefined}
              />
            );
          case "featured-services":
            return (
              <FeaturedServicesSection
                key={sectionConfig.id}
                heading={sectionConfig.config?.heading as string | undefined}
                body={sectionConfig.config?.body as string | undefined}
                services={(
                  sectionConfig.config?.services as
                    | { title: string; description: string }[]
                    | undefined
                ) ?? []}
              />
            );
          case "hero":
            return (
              <HeroSection
                key={sectionConfig.id}
                heading={sectionConfig.config?.heading as string | undefined}
                subtitle={sectionConfig.config?.subtitle as string | undefined}
                imageSrc={sectionConfig.config?.imageSrc as string | undefined}
                imageAlt={sectionConfig.config?.imageAlt as string | undefined}
                ctaText={sectionConfig.config?.ctaText as string | undefined}
                ctaLink={sectionConfig.config?.ctaLink as string | undefined}
              />
            );
          case "experience-cards":
            return (
              <ExperienceCardsSection
                key={sectionConfig.id}
                cards={sectionConfig.config?.cards as { title: string; description: string }[] ?? []}
              />
            );
          case "info-cards":
            return (
              <InfoCardsSection
                key={sectionConfig.id}
                cards={sectionConfig.config?.cards as any[] ?? []}
              />
            );
          case "nav-cards":
            return (
              <NavCardsSection
                key={sectionConfig.id}
                cards={sectionConfig.config?.cards as any[] ?? []}
              />
            );
          case "menu":
            return (
              <MenuListSection
                key={sectionConfig.id}
                items={sectionConfig.config?.items as any[] ?? []}
              />
            );
          case "promotions":
            return (
              <PromotionsSection
                key={sectionConfig.id}
                promotions={sectionConfig.config?.promotions as any[] ?? []}
              />
            );
          default:
            // Unknown or unsupported section definition — render nothing
            // so that a misconfigured section never crashes the page.
            return null;
        }
      })}
    </>
  );
}
