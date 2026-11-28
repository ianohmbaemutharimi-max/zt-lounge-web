import type { SharedContent, SectionType } from "./content.types";

export type { SectionType };

export type SectionId =
  | "hero"
  | "introduction"
  | "menu-preview"
  | "testimonials"
  | "contact-cta"
  | "experience-cards"
  | "featured-services"
  | "info-cards"
  | "nav-cards"
  | "menu"
  | "promotions";

export interface SectionConfig {
  id: SectionId;
  order: number;
  enabled: boolean;
  config?: Record<string, unknown>;
}

export interface PageSectionConfig {
  pageKey: string;
  sections: SectionConfig[];
}

export interface SectionRendererProps {
  sections: SectionConfig[];
  content: SharedContent | null;
  heroProps?: Record<string, unknown>;
}
