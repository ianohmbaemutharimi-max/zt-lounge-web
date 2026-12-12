/**
 * UI-copy constants for site chrome (header/footer).
 * Business data must never be placed here.
 * Keep only strings that are purely presentational/copy.
 */

// WhatsApp prefilled messages
export const WHATSAPP_MESSAGES = {
  // These are just examples - actual messages would be generated from business data
  default: "Hello ZT Lounge, I'd like to inquire about..."
} as const;

// Aria labels for header/footer elements
export const ARIA_LABELS = {
  themeToggle: "Switch to light mode",
  themeToggleDark: "Switch to dark mode",
  skipLink: "Skip to main content",
  homeNav: "Home",
  mobileMenuOpen: "Open mobile menu",
  mobileMenuClose: "Close mobile menu"
} as const;

// Footer credit line (updates automatically)
export const FOOTER_CREDIT = (year: number, businessName: string) =>
  `© ${year} ${businessName}. All rights reserved.`;

export const GOLD_THEME_CREDIT = "Designed with ♥ for luxury";