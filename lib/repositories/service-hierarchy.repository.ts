import { createCookieLessClient } from "@/lib/supabase/cookie-less";
import {
  ServiceCategory,
  ServiceCardType,
  Service,
  NavCard,
  InfoCard,
  PackageCard,
  MediaAsset,
} from "@/types/content.types";
import { resolveMediaForComponent } from "@/lib/media/resolve-media";

interface ServiceHierarchyData {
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
    service: Service;
    navCards: NavCard[];
    infoCards: InfoCard[];
    packageCards: PackageCard[];
  }>;
}

/**
 * Fetches service categories and their associated services, cards, and packages.
 * Groups by service_category_id and resolves media assets.
 */
export async function getServiceHierarchyData(pageId: string): Promise<{
  categories: ServiceHierarchyData[];
}> {
  const supabase = createCookieLessClient();

  // Fetch active service categories (global - no page scoping)
  const { data: categories, error: categoriesError } = await supabase
    .from("service_categories")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (categoriesError) {
    console.error("[service-hierarchy.repository] Failed to fetch service categories:", categoriesError.message);
    return { categories: [] };
  }

  // Fetch active service card types (global - no page scoping)
  const { data: cardTypes, error: cardTypesError } = await supabase
    .from("service_card_types")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  if (cardTypesError) {
    console.error("[service-hierarchy.repository] Failed to fetch service card types:", cardTypesError.message);
    return { categories: [] };
  }

  // Fetch active services scoped by page_id
  const { data: services, error: servicesError } = await supabase
    .from("services")
    .select("*")
    .eq("is_active", true)
    .eq("page_id", pageId)
    .order("display_order", { ascending: true });

  if (servicesError) {
    console.error("[service-hierarchy.repository] Failed to fetch services:", servicesError.message);
    return { categories: [] };
  }

  // Fetch nav cards scoped by page_id
  const { data: navCards, error: navCardsError } = await supabase
    .from("nav_cards")
    .select("*")
    .eq("is_active", true)
    .eq("page_id", pageId)
    .order("display_order", { ascending: true });

  if (navCardsError) {
    console.error("[service-hierarchy.repository] Failed to fetch nav cards:", navCardsError.message);
    return { categories: [] };
  }

  // Fetch info cards scoped by page_id
  const { data: infoCards, error: infoCardsError } = await supabase
    .from("info_cards")
    .select("*")
    .eq("is_active", true)
    .eq("page_id", pageId)
    .order("display_order", { ascending: true });

  if (infoCardsError) {
    console.error("[service-hierarchy.repository] Failed to fetch info cards:", infoCardsError.message);
    return { categories: [] };
  }

  // Fetch package cards scoped by page_id
  const { data: packageCards, error: packageCardsError } = await supabase
    .from("package_cards")
    .select("*")
    .eq("is_active", true)
    .eq("page_id", pageId)
    .order("display_order", { ascending: true });

  if (packageCardsError) {
    console.error("[service-hierarchy.repository] Failed to fetch package cards:", packageCardsError.message);
    return { categories: [] };
  }

  // Create maps for easier lookup
  const categoryMap = new Map<string, ServiceCategory>();
  const cardTypeMap = new Map<string, ServiceCardType>();
  const serviceMap = new Map<string, Service>();

  // Populate maps
  (categories || []).forEach((cat) => {
    categoryMap.set(cat.id, cat as ServiceCategory);
  });

  (cardTypes || []).forEach((ct) => {
    cardTypeMap.set(ct.id, ct as ServiceCardType);
  });

  (services || []).forEach((svc) => {
    serviceMap.set(svc.id, svc as Service);
  });

  // Collect all media_ids that need resolution
  const allMediaIds = new Set<string>();
  (categories || []).forEach((cat) => {
    if (cat.media_id) allMediaIds.add(cat.media_id);
  });
  (services || []).forEach((svc) => {
    if (svc.media_id) allMediaIds.add(svc.media_id);
  });
  (navCards || []).forEach((card) => {
    if (card.media_id) allMediaIds.add(card.media_id);
  });
  (infoCards || []).forEach((card) => {
    if (card.media_id) allMediaIds.add(card.media_id);
  });
  (packageCards || []).forEach((card) => {
    if (card.media_id) allMediaIds.add(card.media_id);
  });

  // Fetch media assets and resolve their public URLs
  const mediaMap = new Map<string, { public_url: string | null; alt_text: string | null } | null>();
  if (allMediaIds.size > 0) {
    try {
      const { data: mediaAssets, error } = await supabase
        .from("media_assets")
        .select("id, public_url, alt_text, is_active")
        .in("id", Array.from(allMediaIds));
      if (!error && mediaAssets) {
        mediaAssets.forEach((asset) => {
          const resolved = resolveMediaForComponent(asset as unknown as MediaAsset);
          mediaMap.set(asset.id, resolved ?? { public_url: null, alt_text: null });
        });
      }
    } catch (err: unknown) {
      console.error("[service-hierarchy.repository] Failed to fetch media assets:", err);
    }
  }

  // Resolve media for a card/entity
  const resolveEntityMedia = (entity: { media_id: string | null }) => {
    if (!entity.media_id) return null;
    return mediaMap.get(entity.media_id) ?? null;
  };

  // Group services by category
  const servicesByCategory = new Map<string, Service[]>();
  (services || []).forEach((svc) => {
    if (svc.service_category_id) {
      if (!servicesByCategory.has(svc.service_category_id)) {
        servicesByCategory.set(svc.service_category_id, []);
      }
      servicesByCategory.get(svc.service_category_id)?.push(svc);
    }
  });

  // Group cards by service card type
  const navCardsByType = new Map<string, NavCard[]>();
  const infoCardsByType = new Map<string, InfoCard[]>();
  const packageCardsByType = new Map<string, PackageCard[]>();

  (navCards || []).forEach((card) => {
    const resolvedCard = {
      ...card,
      media: resolveEntityMedia(card),
    } as NavCard;
    if (!navCardsByType.has(card.service_card_type_id)) {
      navCardsByType.set(card.service_card_type_id, []);
    }
    navCardsByType.get(card.service_card_type_id)?.push(resolvedCard);
  });

  (infoCards || []).forEach((card) => {
    const resolvedCard = {
      ...card,
      media: resolveEntityMedia(card),
    } as InfoCard;
    if (!infoCardsByType.has(card.service_card_type_id)) {
      infoCardsByType.set(card.service_card_type_id, []);
    }
    infoCardsByType.get(card.service_card_type_id)?.push(resolvedCard);
  });

  (packageCards || []).forEach((card) => {
    const resolvedCard = {
      ...card,
      media: resolveEntityMedia(card),
    } as PackageCard;
    if (!packageCardsByType.has(card.service_card_type_id)) {
      packageCardsByType.set(card.service_card_type_id, []);
    }
    packageCardsByType.get(card.service_card_type_id)?.push(resolvedCard);
  });

  // Build hierarchy
  const hierarchy = (categories || []).map((category) => {
    const categoryId = category.id;
    const categoryServices = servicesByCategory.get(categoryId) || [];

    return {
      category: {
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description,
        media_id: category.media_id,
        media: resolveEntityMedia(category),
        display_order: category.display_order,
        is_active: category.is_active,
      },
      services: categoryServices.map((service) => {
        const serviceCardTypeId = service.service_card_type_id;

        return {
          service: {
            id: service.id,
            service_category_id: service.service_category_id,
            service_card_type_id: service.service_card_type_id,
            name: service.name,
            description: service.description,
            price: service.price,
            media_id: service.media_id,
            media: resolveEntityMedia(service),
            display_order: service.display_order,
            is_active: service.is_active,
          },
          navCards: serviceCardTypeId ? (navCardsByType.get(serviceCardTypeId) || []) : [],
          infoCards: serviceCardTypeId ? (infoCardsByType.get(serviceCardTypeId) || []) : [],
          packageCards: serviceCardTypeId ? (packageCardsByType.get(serviceCardTypeId) || []) : [],
        };
      }),
    };
  });

  return { categories: hierarchy };
}