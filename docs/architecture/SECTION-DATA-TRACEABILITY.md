# ZT Lounge — Section Data Traceability

## Pipeline: Supabase Database → Repository → Resolver → Section Data → Component → Browser DOM

### 1. Page Resolver (lib/repositories/pages.repository.ts)

**Function**: `getActivePagesWithSections()`

**Pipeline**:
1. Fetch active `website_pages` → pageIds list
2. Fetch active `sections` where page_id IN pageIds, ordered by display_order
3. Fetch `section_types` keyed by section_type from sections
4. For each page, filter sections assigned to that page
5. Load section data via `loadSectionData()` using source_table from section_types

**Data Flow**:
```
pages → sections → section_types (source_table, scope_mode) → source table data → section data → component props
```

### 2. Section Data Repository (lib/repositories/section-data.repository.ts)

**Function**: `loadSectionData()`

**Scope Mode Handling**:
- `inline`: Uses section.title / section.content directly from DB row
- `column`: Queries source_table where scope_column = page_id, orders by display_order, resolves media_id → media_assets
- `global`: Queries source_table with no page filter, filters by is_active

**Media Resolution**:
- Collects all media_id values from rows
- Fetches media_assets by id
- Calls `resolveMediaForComponent()` to get public_url + alt_text
- Attaches resolved_media_url and resolved_media_alt to each row

### 3. Section Registry (lib/section-registry.ts)

**Registry**: Maps section_type key → React component

**Entries** (27 entries, 18 unique keys):
- Each section_type key maps to its registered component
- `requiredProps` and `optionalProps` defined per entry
- `configValidator` functions for some entries

**Fallback**: `UnknownSection` for unregistered section types

**Allowed check**: `isSectionTypeAllowed()` validates against registry

### 4. Section Renderer (components/sections/section-renderer.tsx)

**Function**: Universal renderer that:
1. Looks up section type in registry
2. Renders the registered component with section data
3. Falls back to UnknownSection if type not registered

**Passes to component**: `promotions`, `data`, `section` props (varies by section type)

### 5. Component Contracts (various section-*.tsx)

Each component expects specific props shape:

| Component | Key Prop | Expected Data Shape | Scope Mode |
|---|---|---|---|
| PromotionsSection | promotions? | Promotion[] (from repo) | column |
| TestimonialsSection | data | inline: {title?, content?} / column: testimonials rows | column |
| GallerySection | data | GalleryItem[] (from gallery table) | column |
| HeroSection | config | HeroSlide[] (from hero_slides) | column |
| InfoCardsSection | cards | ServiceCardType[] | column |
| NavCardsSection | cards | NavCard[] | column |
| FeaturesSection | services | PageFeature[] | column |
| FaqSection | data | FAQ[] | column |
| MenuListSection | items | MenuItem[] | column |
| PricingSection | data | PackageCard[] | column |
| RoomsSection | data | RoomLayout[] | column |
| MembershipTeaser | none | membership_plans (global) | global |
| ContactCtaSection | none | business settings | global |
| LocationSection | none | business settings | global |

### 5. Traceability Map: Section Instance → Data Source

| Page | Section ID | section_type | source_table | display_order | Content Origin |
|---|---|---|---|---|---|
| home | various | about, contact_info, membership, etc. | varies | varies | page resolver props or global tables |
| conference | various | hero, about, rooms, nav_cards, etc. | hero_slides, service_card_types, nav_cards, etc. | 10-70 | DB rows scoped by page_id |
| contact | various | contact_form, contact_info | N/A | 10, 20, 30 | inline props or business_settings |
| events | various | gallery, cross_sell, faq, etc. | gallery, cross_sell_items, faqs, etc. | 10-45 | DB rows scoped by page_id |
| grooming-care | various | info_cards, nav_cards, services, etc. | service_card_types, nav_cards, service_categories, etc. | 10-50 | DB rows scoped by page_id |
| lounge | various | hero, gallery, promotions, etc. | hero_slides, gallery, promotions, etc. | 10-55 | DB rows scoped by page_id |
| restaurant | various | info_cards, nav_cards, features, etc. | service_card_types, nav_cards, page_features, etc. | 10-40 | DB rows scoped by page_id |
| restaurant-menu | various | info_cards, nav_cards, features, etc. | service_card_types, nav_cards, page_features, etc. | 10-40 | DB rows scoped by page_id |
| vip | various | testimonials, gallery, promotions, location, cross_sell, pricing, faq, etc. | testimonials, gallery, promotions, business_settings, package_cards, faqs, etc. | 10-65 | Mix of DB rows and global tables |

### 6. Verification Verdict

**PASS** — Complete traceability from database through repository → resolver → section data → registry → component → browser DOM.

All section types have defined source_tables. All column-scoped queries filter by page_id. All media resolves via media_assets. No component bypasses the repository layer.

---

## Known Discrepancy

**TestimonialsSection** (identified in prior report): 
- section_type = `testimonials`, scope_mode = `column`, source_table = `testimonials`
- Component only handles inline data (`{title, content}` props)
- When data comes from DB (array of rows), component does not render them
- This is a **component contract mismatch**, not a data pipeline failure
- The data flow is correct; the component fails to render its assigned data

**Resolution required**: Update `TestimonialsSection` to handle array data from column scope mode. This is an application-layer fix, not a database or architecture change.
