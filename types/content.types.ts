export interface PageFeature {
  id: string;
  page_key: string;
  title: string;
  description: string;
  icon: string | null;
  media_id: string | null;
  display_order: number;
  is_active: boolean;
}

export interface CrossSellItem {
  id: string;
  source_page_id: string;
  target_page_id: string;
  title: string;
  description: string | null;
  cta_text: string | null;
  target_url: string | null;
  display_order: number | null;
  is_active: boolean | null;
}

export interface FAQ {
  id: string;
  page_id: string;
  question: string;
  answer: string;
  is_active: boolean;
  display_order: number;
}

export interface MenuItem {
  id: string;
  page_id: string;
  name: string;
  description: string | null;
  price: number | null;
  display_order: number | null;
  is_active: boolean | null;
  is_featured: boolean | null;
  media_id: string | null;
  category_id: string | null;
  media?: MediaAsset | null;
}

export interface RoomLayout {
  id: string;
  page_id: string;
  layout_name: string;
  capacity_min: number | null;
  capacity_max: number | null;
  description: string | null;
  icon_class: string | null;
  display_order: number | null;
  is_active: boolean | null;
}

export interface BusinessSettings {
  id: string;
  business_name: string | null;
  tagline: string | null;
  about_text: string | null;
  phone: string | null;
  email: string | null;
  whatsapp: string | null;
  address: string | null;
  address_line: string | null;
  city: string | null;
  address_region: string | null;
  postal_code: string | null;
  country: string | null;
  price_range: string | null;
  opening_hours: Record<string, string> | null;
  google_maps_url: string | null;
  google_reviews_url: string | null;
  latitude: number | null;
  longitude: number | null;
  facebook: string | null;
  instagram: string | null;
  twitter: string | null;
  tiktok: string | null;
  logo_media_id: string | null;
  favicon_media_id: string | null;
  logo_url: string | null;
  resolved_logo_url: string | null;
  resolved_favicon_url: string | null;
  footer_blurb: string | null;
}

export interface Branding {
  id: string;
  brand_name: string;
  tagline: string | null;
  mission: string | null;
  vision: string | null;
  primary_color: string | null;
  secondary_color: string | null;
  accent_color: string | null;
  color_palette: unknown;
  primary_font: string | null;
  secondary_font: string | null;
  font_config: unknown;
  social_media_assets: unknown;
  is_active: boolean;
  version: string | null;
}

/**
 * MediaAsset represents a record from the media_assets database table.
 *
 * NOTE: `public_url` is NOT a database column — it is computed at runtime by
 * resolveMedia(). It is included here as an optional field for convenience
 * when components already have a resolved media object.
 */
export interface MediaAsset {
  id: string;
  content_hash: string | null;
  public_url: string | null;
  file_name: string | null;
  file_size: number | null;
  mime_type: string | null;
  created_at: string;
  updated_at: string;
  created_by: string | null;
  updated_by: string | null;
  alt_text: string | null;
  media_type: string | null;
  category: string | null;
  page_id: string | null;
  is_active: boolean;
  display_id: number | null;
  width: number | null;
  height: number | null;
}

/**
 * ResolvedMediaAsset combines database media metadata with the runtime-computed
 * public URL. Use this type when passing media to components that need the URL.
 */
export interface ResolvedMediaAsset {
  media: MediaAsset;
  public_url: string;
  error: string | null;
}

export interface NavCard {
  id: string;
  page_id: string;
  service_card_type_id: string;
  name: string;
  slug: string;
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
  media: { public_url: string | null; alt_text: string | null } | null;
}

export interface InfoCard {
  id: string;
  page_id: string;
  service_card_type_id: string;
  name: string;
  slug: string;
  description: string | null;
  tag: string | null;
  icon: string | null;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
  media: { public_url: string | null; alt_text: string | null } | null;
}

export interface PackageCard {
  id: string;
  page_id: string;
  service_card_type_id: string;
  name: string;
  slug: string;
  description: string | null;
  tag: string | null;
  icon: string | null;
  media_id: string | null;
  alt_text: string | null;
  featured: boolean;
  is_active: boolean;
  display_order: number;
  image_url: string | null;
  media: { public_url: string | null; alt_text: string | null } | null;
}

/** Service card type from service_card_types table (distinguished from service_category via section_types.source_table). */
export interface ServiceCardType {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  media_id: string | null;
  display_order: number;
  is_active: boolean;
}

/** Service category from service_categories table. */
export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  media_id: string | null;
  display_order: number;
  is_active: boolean;
}

/** Junction table linking service categories to card types */
export interface ServiceCategoryCardType {
  id: string;
  service_category_id: string;
  service_card_type_id: string;
  display_order: number;
  is_active: boolean;
}

/** Section content selection configuration */
export interface SectionContentSelection {
  id: string;
  page_section_id: string;
  service_category_id: string | null;
  service_card_type_id: string | null;
  display_order: number;
  is_active: boolean;
}

/** Individual service from services table, linked to category and/or card type. */
export interface Service {
  id: string;
  service_category_id: string | null;
  service_card_type_id: string | null;
  name: string;
  description: string | null;
  price: number | string | null;
  media_id: string | null;
  display_order: number;
  is_active: boolean;
}

/** Branding asset linking branding to media_assets (logo, favicon, etc.). */
export interface BrandingAsset {
  id: string;
  branding_id: string;
  media_id: string | null;
  name: string;
  is_active: boolean;
}

export interface HeroSlide {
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
  media?: MediaAsset | null;
}

export interface ActivePage {
  id: string;
  name: string;
  slug: string;
  is_active: boolean;
  service_cards_enabled?: boolean;
  service_packages_enabled?: boolean;
}

export interface PageSectionWithType {
  section: {
    id: string;
    page_id: string;
    section_type: string;
    title: string | null;
    content: string | null;
    display_order: number;
    is_active: boolean;
    config: Record<string, unknown>;
    anchor: string | null;
  };
  sectionType: SectionType | null;
}

export interface PageSection {
  id: string;
  page_id: string;
  section_type: string;
  title: string | null;
  content: string | null;
  display_order: number;
  is_active: boolean;
  config: Record<string, unknown>;
  anchor: string | null;
}

export interface SectionType {
  key: string;
  label: string;
  scope_mode: string;
  source_table: string | null;
  scope_column: string | null;
  renderer: string;
  page_flag: string | null;
  default_config: Record<string, unknown>;
  is_active: boolean;
}

export interface Promotion {
  id: string;
  page_id: string | null;
  title: string;
  description: string | null;
  badge: string | null;
  cta_text: string | null;
  cta_link: string | null;
  display_order: number;
  is_active: boolean;
  show_on_homepage: boolean;
  media_id: string | null;
}

export interface MembershipPlan {
  id: string;
  page_id: string;
  name: string;
  description: string | null;
  price: number | string | null;
  annual_price: number;
  registration_fee: number | null;
  display_order: number;
  is_active: boolean;
  benefits: string[];
}

export interface NavTreeItem {
  /** The route path (from website_pages.route_path) */
  routePath: string;
  /** The display label (from website_pages.name or nav_label) */
  label: string;
  /** Whether this page shows in navigation */
  showInNav: boolean;
  /** Child/nested items */
  children: NavTreeItem[];
  /** Navigation order */
  navOrder: number;
  /** nav_group from website_pages */
  navGroup?: string;
}

export interface FooterGroup {
  /** The group name (e.g., "quick", "services") */
  name: string;
  /** Links ordered by footer_order */
  links: { routePath: string; label: string }[];
}

/** Complete site chrome data returned by getSiteChrome() */
export interface SiteChrome {
  /** Business data */
  business: {
    name: string | null;
    tagline: string | null;
    footerBlurb: string | null;
    addressLine: string | null;
    city: string | null;
    country: string | null;
    phone: string | null;
    whatsapp: string | null;
    email: string | null;
    socials: {
      facebook: string | null;
      instagram: string | null;
    };
    latitude: number | null;
    longitude: number | null;
    openingHours: Record<string, string> | null;
  };
  /** Logos - dark and light theme variants */
  logos: {
    dark: MediaAsset | null;
    light: MediaAsset | null;
  };
  /** Nav tree (top-level items and groups with children, ordered by nav_order) */
  navTree: NavTreeItem[];
  /** Footer groups ordered by footer_order */
  footerGroups: FooterGroup[];
}

export interface RouteMapping {
  legacyPath: string;
  nextRoute: string;
}

/** Deprecated: Use SiteChrome instead for new chrome data. */
export interface SharedContent {
  business: BusinessSettings | null;
  branding: Branding | null;
  logo: MediaAsset | null;
  favicon: MediaAsset | null;
  navigation: NavCard[];
  heroSlides: HeroSlide[];
}

/**
 * Section type definition from the section_types table.
 * Defines which React component renders a given section_type and how its data is scoped.
 */
export interface SectionTypeDef {
  key: string;
  label: string;
  renderer: string;
  scope_mode: "inline" | "column" | "global";
  source_table: string | null;
  scope_column: string | null;
  page_flag: string | null;
  default_config: Record<string, unknown>;
  is_active: boolean;
}

/**
 * A page section enriched with its SectionTypeDef and page_flag permission check.
 */
export interface EnrichedSection {
  section: {
    id: string;
    page_id: string;
    section_type: string;
    title: string | null;
    content: string | null;
    display_order: number;
    is_active: boolean;
    config: Record<string, unknown>;
    anchor: string | null;
  };
  sectionType: SectionTypeDef | null;
  canRender: boolean;
}

/**
 * Page-level configuration from website_pages (nav_group, route_path, footer_groups, etc.).
 */
export interface PageConfig {
  route_path: string;
  nav_group: string | null;
  nav_order: number;
  show_in_nav: boolean;
  footer_groups: string[];
  footer_order: number;
}

/**
 * Information needed to render a single section via the universal SectionRenderer.
 */
export interface SectionRenderInfo {
  key: string;                       // section_type
  sectionType: SectionTypeDef | null;
  section: PageSection;
  media: MediaAsset | null;
  config: Record<string, unknown>;
  anchor: string | null;
  /** Data loaded from the section's source_table (or inline title/content). */
  data: unknown;
}

/**
 * Base props that SectionRenderer passes to every section component.
 * All section component interfaces should extend this to accept the
 * mapped props (heading, body, imageSrc, cards, items, etc.) without
 * TypeScript excess-property errors.
 */
export interface BaseSectionProps {
  section?: PageSection;
  media?: MediaAsset | null;
  config?: Record<string, unknown>;
  anchor?: string | null;
  data?: unknown;
  /** Mapped content fields */
  heading?: string;
  body?: string;
  imageSrc?: string;
  imageAlt?: string;
  ctaText?: string;
  ctaLink?: string;
  cards?: unknown[];
  items?: unknown[];
  services?: unknown[];
  promotions?: unknown[];
}

export interface ServiceSectionData {
  categories: Array<{
    category: {
      id: string;
      name: string;
      slug: string;
      description: string | null;
      media_id: string | null;
      display_order: number;
      is_active: boolean;
    };
    services: Array<{
      service: {
        id: string;
        service_category_id: string | null;
        service_card_type_id: string | null;
        name: string;
        description: string | null;
        price: number | string | null;
        media_id: string | null;
        display_order: number;
        is_active: boolean;
      };
      navCards: NavCard[];
      infoCards: InfoCard[];
      packageCards: PackageCard[];
    }>;
  }>;
}

/**
 * Result of page resolution: page, config, sections ready to render, and shared content.
 */
export interface PageResolutionResult {
  page: ActivePage | null;
  config: PageConfig | null;
  sections: SectionRenderInfo[];
  shared: SharedContent;
}