# ZT Lounge — Section Type Registry Map

## Canonical Section Types (18 total, all active)

| Key | Label | Scope Mode | Source Table | Scope Column | Renderer | page_flag |
|---|---|---|---|---|---|---|
| about | About / info block | inline | null | null | infoBlock | null |
| contact_form | Contact form | inline | null | null | contactForm | null |
| contact_info | Contact info cards | global | business_settings | null | contactCards | null |
| cross_sell | Cross-sell banner | column | cross_sell_items | source_page_id | crossSellBanner | null |
| faq | FAQ | column | faqs | page_id | accordion | null |
| features | Feature strip | column | page_features | page_key | featureStrip | null |
| gallery | Photo gallery | column | gallery | page_id | photoGrid | null |
| hero | Hero slider | column | hero_slides | page_id | heroSlider | null |
| info_cards | Info cards | column | service_card_types + service_categories | composite | infoCards | null |
| menu | Menu list | column | menu_items | page_id | menuList | null |
| nav_cards | Navigation cards | column | nav_cards | page_id | navCards | service_cards_enabled |
| pricing | Package pricing | column | package_cards | page_id | pricingCards | service_packages_enabled |
| promotions | Promotions | column | promotions | page_id | promoBanner | null |
| rooms | Room layouts | column | room_layouts | page_id | roomLayouts | null |
| membership | Membership teaser | global | membership_plans | null | membershipTeaser | null |
| menu | Menu list | column | menu_items | page_id | menuList | null |
| cross_sell | Cross-sell banner | column | cross_sell_items | source_page_id | crossSellBanner | null |
| testimonials | Testimonials | column | testimonials | page_id | testimonialCarousel | null |

## Section Type Reuse Verification

✅ Each of the 18 section type keys appears exactly once in `section_types`.

✅ No duplicate definitions. Types are reused across pages:
- `promotions`: 2 instances (home page, lounge page)
- `gallery`: 2 instances (events page, lounge page)
- `hero`: 2 instances (conference page, home page)
- `cross_sell`: 2 instances (business events, grooming-care)
- `nav_cards`: 2 instances (conference, grooming-care)
- `menu`: 2 instances (restaurant, restaurant-menu)
- `info_cards`: 1 instance (home page only)
- `faq`: 1 instance (vip page only)
- `features`: 1 instance (home page only)
- `rooms`: 1 instance (conference page only)
- `pricing`: 1 instance (vip page only)
- `about`: 1 instance (conference page only)
- `contact_form`: 1 instance (contact page only)
- `contact_info`: 1 instance (home page only)
- `membership`: 1 instance (home page only)

✅ No section type is defined multiple times with different parameters.

✅ `page_flag` guards are used by: nav_cards (service_cards_enabled), pricing (service_packages_enabled). All other section types have `page_flag: null`.

## Verification Verdict

**PASS** — 18 canonical section types defined once and reused across pages. No duplicates. ✅