# 02 — Database Map

Every table below was read from the live project. Row counts are exact, taken on 2026-12-15.

Project: `zt lounge` · ref `jczwilrysvnhcjzjztbi` · eu-west-1 · Postgres 17.6.1.141
**43 tables, all with RLS enabled.**

## 1. What the website reads

These are the only tables the public site queries.

| Table | Rows | Scoped by | Purpose |
|---|---|---|---|
| `website_pages` | 10 | `slug`, `is_active` | Route registry; nav/footer config; the two feature flags. |
| `sections` | 85 (84 active) | `page_id` | One row per placed section: type, title, content, `display_order`, `config` jsonb, `anchor`. |
| `section_types` | 17 | `key` | **The driver.** Declares `source_table`, `scope_mode`, `scope_column`, `page_flag`, `renderer`. |
| `media_assets` | 110 | `id` via `media_id` | Single media source of truth: `public_url`, `alt_text`, `is_active`. |
| `business_settings` | 1 | singleton | Name, address, phone, WhatsApp, email, socials, hours (jsonb), lat/lng. |
| `branding` | — | `is_active` | Brand name and tagline for metadata. |
| `branding_assets` | — | `branding_id` + `name` | Logo/favicon, found by name `"Primary Logo"` / `"Favicon"`. |
| `hero_slides` | 27 (25 active) | `page_id` | Hero content + `media_id` + `buttons` (JSON **string**). |
| `info_cards` | 43 | `page_id` | Information service cards. |
| `nav_cards` | 8 | `page_id` | Navigation cards (need `href`); also reused as global chrome. |
| `package_cards` | 13 | `page_id` | Priced packages; owns its own `price`. |
| `gallery` | 27 | `page_id` / `show_in_gallery_page` | Gallery images. |
| `faqs` | 9 | `page_id` | Question/answer pairs. |
| `menu_items` | 11 (3 active) | `page_id` | Menu entries; `category_id` → `menu_categories`. |
| `promotions` | 3 | `page_id`, `show_on_homepage` | Promo banners. |
| `room_layouts` | 5 | `page_id` | Room/conference layouts. |
| `testimonials` | 3 | `page_id` | Requires `is_active` **and** `approved`. |
| `cross_sell_items` | 5 | `source_page_id` | Cross-sell banner between pages. |
| `membership_plans` | 4 | global | Membership teaser. |
| `page_features` | 4 | `page_key` | Homepage feature strip. `page_key` holds a **page UUID**, not a slug. |

> `service_categories` (8), `service_card_types` (3), `services` (64) and
> `service_category_card_types` (23) are read **only** by
> `service-hierarchy.repository.ts`, which no route can reach today.
> See `05-GAPS-AND-STATUS.md` §4.

## 2. Section type → source table (the real join)

`section_types` copied verbatim. `scope_column` is what the loader filters on.

| `key` | Renderer | `scope_mode` | `scope_column` | `source_table` | `page_flag` |
|---|---|---|---|---|---|
| `hero` | heroSlider | column | `page_id` | `hero_slides` | — |
| `about` | infoBlock | inline | — | — | — |
| `contact_form` | contactForm | inline | — | — | — |
| `info_cards` | infoCards | column | `page_id` | `info_cards` | `service_cards_enabled` |
| `nav_cards` | navCards | column | `page_id` | `nav_cards` | `service_cards_enabled` |
| `features` | featureStrip | column | `page_key` | `page_features` | — |
| `gallery` | photoGrid | column | `page_id` | `gallery` | — |
| `testimonials` | testimonialCarousel | column | `page_id` | `testimonials` | — |
| `faq` | accordion | column | `page_id` | `faqs` | — |
| `menu` | menuList | column | `page_id` | `menu_items` | — |
| `pricing` | pricingCards | column | `page_id` | `package_cards` | `service_packages_enabled` |
| `promotions` | promoBanner | column | `page_id` | `promotions` | — |
| `rooms` | roomLayouts | column | `page_id` | `room_layouts` | — |
| `cross_sell` | crossSellBanner | column | `source_page_id` | `cross_sell_items` | — |
| `contact_info` | contactCards | **global** | — | `business_settings` | — |
| `location` | locationMap | **global** | — | `business_settings` | — |
| `membership` | membershipTeaser | **global** | — | `membership_plans` | — |

Two things to notice:

1. `contact_info` and `location` both point at `business_settings`, which has **no
   `is_active` column** — so both are dropped by the loader's blanket filter.
2. `features` uses `page_key`, which must hold the page's UUID. `home` is
   `c9924d4c-93d2-4347-94da-d894a8bbb6af`, and all 4 rows use it — so `features` *does* match.

## 3. Section distribution per page (active sections)

| Page | Sections (in `display_order`) |
|---|---|
| `home` | hero → about → info_cards → features → nav_cards → membership → promotions → gallery → testimonials → faq → location |
| `restaurant` | hero → about → info_cards → nav_cards → **menu** → pricing → promotions → gallery → faq → cross_sell → location |
| `restaurant-menu` | hero → **menu** → promotions → gallery → faq → location |
| `conference` | hero → about → **rooms** → info_cards → nav_cards → pricing → promotions → gallery → faq → cross_sell → location |
| `lounge` | hero → about → info_cards → nav_cards → pricing → promotions → gallery → faq → cross_sell → location |
| `vip` | hero → about → info_cards → nav_cards → pricing → promotions → gallery → faq → cross_sell → location |
| `events` | hero → about → info_cards → nav_cards → pricing → promotions → gallery → faq → location |
| `grooming-care` | hero → about → info_cards → nav_cards → pricing → promotions → gallery → faq → location |
| `contact` | contact_info → contact_form → location → gallery |
| `gallery` | gallery → faq → location |
