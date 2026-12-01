"use server";

import { createClient } from "@/lib/supabase/server";
import { type NavTreeItem, type SiteChrome } from "@/types/content.types";

// Minimal getSiteChrome - fetch basic data
export async function getSiteChrome(): Promise<SiteChrome> {
  const supabase = await createClient();

  // Fetch business settings
  let businessSettings: unknown = null;
  try {
    const { data, error } = await supabase
      .from("business_settings")
      .select("*")
      .limit(1)
      .maybeSingle();
    if (!error) businessSettings = data;
  } catch (err) {
    console.error("getSiteChrome business error:", err);
  }

  // Fetch website pages for nav
  let pages: unknown[] = [];
  try {
    const { data, error } = await supabase
      .from("website_pages")
      .select("*")
      .eq("is_active", true);
    if (!error && data) pages = data;
  } catch (err) {
    console.error("getSiteChrome pages error:", err);
  }

  // Simple nav tree - home only for now
  const navTree: NavTreeItem[] = [];
  const homePage = pages.find((p) => {
  const typedPage = p as { slug: string; route_path?: string; nav_label?: string; name?: string; show_in_nav?: boolean; nav_order?: number; nav_group?: string };
  return typedPage.slug === "home";
});
  if (homePage) {
    navTree.push({
      routePath: (homePage as { route_path?: string }).route_path || "/",
      label: ((homePage as { nav_label?: string; name?: string }).nav_label ?? (homePage as { name?: string }).name) || "/",
      showInNav: (homePage as { show_in_nav?: boolean }).show_in_nav ?? true,
      children: [],
      navOrder: (homePage as { nav_order?: number }).nav_order ?? 0,
      navGroup: (homePage as { nav_group?: string }).nav_group,
    });
  }

  // Simple footer groups
  const footerGroups = [
    {
      name: "quick",
      links: [
        { routePath: "/", label: "Home" },
        { routePath: "/experiences/restaurant", label: "Restaurant" },
        { routePath: "/experiences/lounge", label: "Lounge" },
        { routePath: "/experiences/vip", label: "VIP" },
        { routePath: "/business/events", label: "Events" },
        { routePath: "/business/conference", label: "Conference" },
        { routePath: "/business/grooming-care", label: "Auto Spa" },
        { routePath: "/gallery", label: "Gallery" },
        { routePath: "/contact", label: "Contact" },
      ],
    },
    {
      name: "services",
      links: [
        { routePath: "/experiences/restaurant", label: "Restaurant" },
        { routePath: "/experiences/lounge", label: "Lounge" },
        { routePath: "/experiences/vip", label: "VIP" },
        { routePath: "/business/events", label: "Events" },
        { routePath: "/business/conference", label: "Conference" },
        { routePath: "/business/grooming-care", label: "Auto Spa" },
      ],
    },
  ];

  // Simple logos - use primary logo for both (since dark/light variants may be missing)
  const logos = {
    dark: null,
    light: null,
  };

  return {
    business: businessSettings
      ? {
          name: (businessSettings as { business_name?: string }).business_name || null,
          tagline: (businessSettings as { tagline?: string }).tagline || null,
          footerBlurb: (businessSettings as { footer_blurb?: string }).footer_blurb || null,
          addressLine: (businessSettings as { address_line?: string }).address_line || null,
          city: (businessSettings as { city?: string }).city || null,
          country: (businessSettings as { country?: string }).country || null,
          phone: (businessSettings as { phone?: string }).phone || null,
          whatsapp: (businessSettings as { whatsapp?: string }).whatsapp || null,
          email: (businessSettings as { email?: string }).email || null,
          socials: {
            facebook: (businessSettings as { facebook?: string }).facebook || null,
            instagram: (businessSettings as { instagram?: string }).instagram || null,
          },
          latitude: (businessSettings as { latitude?: number }).latitude || null,
          longitude: (businessSettings as { longitude?: number }).longitude || null,
          openingHours: (businessSettings as { opening_hours?: string }).opening_hours || null,
        }
      : {
          name: null,
          tagline: null,
          footerBlurb: null,
          addressLine: null,
          city: null,
          country: null,
          phone: null,
          whatsapp: null,
          email: null,
          socials: {
            facebook: null,
            instagram: null,
          },
          latitude: null,
          longitude: null,
          openingHours: null,
        },
    navTree,
    footerGroups,
    logos,
  } as SiteChrome;
}