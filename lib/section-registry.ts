/**
 * Section Registry — Allowlist mapping section_type keys to React components.
 *
 * Only section types listed here may be rendered by the universal SectionRenderer.
 * Unknown section types fall back to UnknownSection.
 *
 * page_flag guards are enforced by the Page Resolver before sections reach the renderer.
 */

import type { SectionTypeDef } from "@/types/content.types";
import type { ComponentType } from "react";

import { InfoCardsSection } from "@/components/sections/info-cards-section";
import { NavCardsSection } from "@/components/sections/nav-cards-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { LocationSection } from "@/components/sections/location-section";
import { MembershipTeaser } from "@/components/sections/membership-teaser";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroductionSection } from "@/components/sections/introduction-section";
import { MenuListSection } from "@/components/sections/menu-list-section";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ExperienceCardsSection } from "@/components/sections/experience-cards-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { CrossSellSection } from "@/components/sections/cross-sell-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { RoomsSection } from "@/components/sections/rooms-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { UnknownSection } from "@/components/sections/unknown-section";

interface SectionRegistryEntry {
  component: ComponentType<any>;
  requiredProps: string[];
  optionalProps: string[];
  configValidator?: (config: Record<string, unknown>) => boolean;
}

/**
 * Allowlisted section types. Only these section_type keys may be rendered
 * through the universal SectionRenderer.
 */
export const sectionRegistry: Record<string, SectionRegistryEntry> = {
  hero: {
    component: HeroSection,
    requiredProps: ["config"],
    optionalProps: [],
  },
  about: {
    component: IntroductionSection,
    requiredProps: ["title", "content"],
    optionalProps: [],
  },
  info_cards: {
    component: InfoCardsSection,
    requiredProps: ["cards"],
    optionalProps: [],
    configValidator: (config) => config?.group_by !== undefined,
  },
  nav_cards: {
    component: NavCardsSection,
    requiredProps: ["cards"],
    optionalProps: [],
    configValidator: (config) => config?.group_by !== undefined,
  },
  features: {
    component: FeaturedServicesSection,
    requiredProps: ["services"],
    optionalProps: [],
  },
  gallery: {
    component: GallerySection,
    requiredProps: [],
    optionalProps: [],
  },
  testimonials: {
    component: TestimonialsSection,
    requiredProps: [],
    optionalProps: [],
  },
  faq: {
    component: FaqSection,
    requiredProps: [],
    optionalProps: [],
  },
  location: {
    component: LocationSection,
    requiredProps: [],
    optionalProps: [],
  },
  membership: {
    component: MembershipTeaser,
    requiredProps: [],
    optionalProps: [],
  },
  pricing: {
    component: PricingSection,
    requiredProps: [],
    optionalProps: [],
  },
  cross_sell: {
    component: CrossSellSection,
    requiredProps: [],
    optionalProps: [],
  },
  contact_info: {
    component: ContactCtaSection,
    requiredProps: [],
    optionalProps: [],
  },
  contact_form: {
    component: ContactFormSection,
    requiredProps: [],
    optionalProps: [],
  },
  rooms: {
    component: RoomsSection,
    requiredProps: [],
    optionalProps: [],
  },
  /// Promotions handled inline by page components but registered for completeness:
  promo_banner: {
    component: PromotionsSection,
    requiredProps: ["promotions"],
    optionalProps: [],
  },
  promotions: {
    component: PromotionsSection,
    requiredProps: ["promotions"],
    optionalProps: [],
  },
  experience_cards: {
    component: ExperienceCardsSection,
    requiredProps: ["cards"],
    optionalProps: [],
  },
} as const;

/**
 * Look up a registered component for a section_type key.
 * Returns UnknownSection fallback if not registered.
 */
export function getSectionComponent(
  sectionTypeKey: string | null | undefined,
): ComponentType<any> {
  if (!sectionTypeKey) return UnknownSection;
  const entry = sectionRegistry[sectionTypeKey];
  return entry ? entry.component : UnknownSection;
}

/**
 * Check if a section_type key is in the allowlist.
 */
export function isSectionTypeAllowed(sectionTypeKey: string): boolean {
  return sectionTypeKey in sectionRegistry;
}

/**
 * Get the list of all registered section type keys.
 */
export function getRegisteredSectionTypes(): string[] {
  return Object.keys(sectionRegistry);
}