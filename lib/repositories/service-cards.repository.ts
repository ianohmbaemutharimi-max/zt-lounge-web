import { createCookieLessClient } from "@/lib/supabase/cookie-less";

/**
 * Service Cards Repository - DEPRECATED
 * 
 * This file contains deprecated queries that reference old table names
 * that no longer exist after the schema migration.
 * 
 * OLD TABLES (no longer exist):
 * - service_nav_cards
 * - service_info_cards  
 * - service_package_cards
 * 
 * NEW TABLES:
 * - nav_cards
 * - info_cards
 * - package_cards
 * 
 * Use service-hierarchy.repository.ts instead for new service data queries.
 */

/**
 * @deprecated Use getServiceHierarchyData() from service-hierarchy.repository.ts
 * This function references the old 'service_nav_cards' table which no longer exists.
 */
export async function getActiveServiceCardsCount(): Promise<number> {
  console.warn("[service-cards.repository] getActiveServiceCardsCount() is deprecated. Use service-hierarchy.repository instead.");
  
  const supabase = createCookieLessClient();

  try {
    // These queries will fail because the tables don't exist
    const [
      { count: navCount },
      { count: infoCount },
      { count: packageCount },
    ] = await Promise.all([
      supabase
        .from("service_nav_cards")  // Table doesn't exist
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_info_cards")  // Table doesn't exist
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
      supabase
        .from("service_package_cards")  // Table doesn't exist
        .select("*", { count: "exact", head: true })
        .eq("is_active", true),
    ]);

    return (navCount || 0) + (infoCount || 0) + (packageCount || 0);
  } catch (error) {
    console.error("[service-cards.repository] Error fetching active service cards count:", error);
    return 0;
  }
}
