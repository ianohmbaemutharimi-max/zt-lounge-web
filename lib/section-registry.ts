/**
 * Section Registry — Allowlist mapping section_type keys to React components.
 *
 * Only section types listed here may be rendered by the universal SectionRenderer.
 * Unknown section types fall back to UnknownSection.
 *
 * Keys must match the `key` column in the `section_types` DB table exactly.
 * page_flag guards are enforced by the Page Resolver before sections reach the renderer.
 */

import type { BaseSectionProps } from "@/types/content.types";
import type { ComponentType } from "react";

import { HeroSection } from "@/components/sections/hero-section";
import { IntroductionSection } from "@/components/sections/introduction-section";
import { InfoCardsSection } from "@/components/sections/info-cards-section";
import { NavCardsSection } from "@/components/sections/nav-cards-section";
import { FeaturedServicesSection } from "@/components/sections/featured-services-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FaqSection } from "@/components/sections/faq-section";
import { LocationSection } from "@/components/sections/location-section";
import { MembershipTeaser } from "@/components/sections/membership-teaser";
import { MenuListSection } from "@/components/sections/menu-list-section";
import { PromotionsSection } from "@/components/sections/promotions-section";
import { ContactCtaSection } from "@/components/sections/contact-cta-section";
import { CrossSellSection } from "@/components/sections/cross-sell-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { RoomsSection } from "@/components/sections/rooms-section";
import { ContactFormSection } from "@/components/sections/contact-form-section";
import { UnknownSection } from "@/components/sections/unknown-section";

// Each section component extends BaseSectionProps but narrows its array fields
// to concrete types (e.g. NavCard[], GalleryItem[]). The cast in getSectionComponent
// is safe because mapSectionProps passes unknown[] and each component handles its
// own data-fallback pattern.
type SectionComponent = ComponentType;

interface SectionRegistryEntry {
  component: SectionComponent;
  requiredProps: string[];
  optionalProps: string[];
  configValidator?: (config: Record<string, unknown>) => boolean;
}

/**
 * Allowlisted section types. Only these section_type keys may be rendered
 * through the universal SectionRenderer. Keys are verified against the live
 * section_types table (see AUDIT_REPORT.md § Section Registry).
 */
export const sectionRegistry: Record<string, SectionRegistryEntry> = {
  // --- column scope (page_id-scoped source table) ---
  // `hero` is column-scoped on `hero_slides` (scope_column = page_id), so the
  // resolver supplies its rows through `data`. HeroSection narrows that array
  // itself via mapHeroSlides().
  hero: {
    component: HeroSection,
    requiredProps: ["data"],
    optionalProps: ["section", "media", "config", "anchor"],
  },

  // --- inline scope (title/content only) ---
  about: {
    component: IntroductionSection,
    requiredProps: ["title", "content"],
    optionalProps: [],
  },
  contact_form: {
    component: ContactFormSection,
    requiredProps: [],
    optionalProps: [],
  },

  // --- column scope (page_id-scoped source table) ---
  info_cards: {
    component: InfoCardsSection,
    requiredProps: ["cards"],
    optionalProps: [],
    configValidator: (config) => "group_by" in config,
  },
  nav_cards: {
    component: NavCardsSection,
    requiredProps: ["cards"],
    optionalProps: [],
    configValidator: (config) => "group_by" in config,
  },
  features: {
    component: FeaturedServicesSection,
    requiredProps: ["services"],
    optionalProps: [],
    configValidator: (config) => "services" in config,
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
  menu: {
    component: MenuListSection,
    requiredProps: ["items"],
    optionalProps: [],
  },
  pricing: {
    component: PricingSection,
    requiredProps: [],
    optionalProps: [],
  },
  promotions: {
    component: PromotionsSection,
    requiredProps: ["promotions"],
    optionalProps: [],
    configValidator: (config) => "promo_text" in config,
  },
  rooms: {
    component: RoomsSection,
    requiredProps: [],
    optionalProps: [],
  },
  cross_sell: {
    component: CrossSellSection,
    requiredProps: [],
    optionalProps: [],
  },

  // --- global scope (no page_id filter) ---
  contact_info: {
    component: ContactCtaSection,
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
} as const;

/**
 * Look up a registered component for a section_type key.
 * Returns UnknownSection fallback if not registered.
 */
export function getSectionComponent(
  sectionTypeKey: string | null | undefined,
): ComponentType<BaseSectionProps> {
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