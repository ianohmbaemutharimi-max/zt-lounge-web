// Legacy HTML href → Next.js App Router route mapping
// Pure utility — no Supabase imports, safe for Client Components.

export interface RouteMapping {
  legacyPath: string;
  nextRoute: string;
}

const LEGACY_ROUTE_MAP: RouteMapping[] = [
  { legacyPath: "pages/experiences/restaurant.html", nextRoute: "/experiences/restaurant" },
  { legacyPath: "pages/experiences/lounge.html", nextRoute: "/experiences/lounge" },
  { legacyPath: "pages/experiences/vip.html", nextRoute: "/experiences/vip" },
  { legacyPath: "pages/business/events.html", nextRoute: "/business/events" },
  { legacyPath: "pages/business/conference.html", nextRoute: "/business/conference" },
  { legacyPath: "pages/business/grooming-care.html", nextRoute: "/business/grooming-care" },
  { legacyPath: "pages/contact/contact.html", nextRoute: "/contact" },
  { legacyPath: "pages/business/barbershop.html", nextRoute: "/business/grooming-care" },
  { legacyPath: "pages/business/autospa.html", nextRoute: "/contact" },
  { legacyPath: "pages/business/carpet-cleaning.html", nextRoute: "/contact" },
];

export function mapLegacyHref(href: string): string {
  const mapping = LEGACY_ROUTE_MAP.find((m) => m.legacyPath === href);
  if (mapping) {
    return mapping.nextRoute;
  }
  // Unknown legacy paths must not be returned as raw legacy HTML paths.
  // Return a safe fallback so navigation links never produce broken 404 URLs.
  return "#";
}