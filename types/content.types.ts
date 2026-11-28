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

export interface MediaAsset {
  id: string;
  public_url: string;
  alt_text: string | null;
  mime_type: string | null;
  media_type: string | null;
  file_name: string | null;
  is_active: boolean;
  category: string | null;
  page_id: string | null;
  width: number | null;
  height: number | null;
}

export interface NavCard {
  id: string;
  page_id: string;
  category_id: string | null;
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

export interface SharedContent {
  business: BusinessSettings | null;
  branding: Branding | null;
  logo: MediaAsset | null;
  favicon: MediaAsset | null;
  navigation: NavCard[];
  heroSlides: HeroSlide[];
}

export interface RouteMapping {
  legacyPath: string;
  nextRoute: string;
}