import { createCookieLessClient } from "@/lib/supabase/cookie-less";

/**
 * Service Cards Repository
 * WI-8: Queries service cards from the split tables (nav_cards, info_cards, package_cards)
 * Returns count of active service cards across all three tables.
 */

export async function getActiveServiceCardsCount(): Promise<number> {
  const supabase = createCookieLessClient();

  try {
    const [
      { count: navCount },
      { count: infoCount },
      { count: packageCount },
    ] = await Promise.all([
      supabase
        .from("service_nav_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_info_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_package_cards")
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
    ]);

    return (navCount || 0) + (infoCount || 0) + (packageCount || 0);
  } catch (error) {
    console.error("Error fetching active service cards count:", error);
    return 0;
  }
}
