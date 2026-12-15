# ZT Lounge — Canonical Page & Section Audit

## 1.1 Database Hierarchy

### website_pages Table (10 active)
- id: uuid PK, slug: text UNIQUE, name: text, is_active: boolean
- Rows: home(c9924d4c...), conference(0d792ec3...), contact(b164c0af...), events(933def30...), grooming-care(da3c1c25...), lounge(df2fac51...), restaurant(86de369b...), restaurant-menu(7252fdaa...), vip(f3f4d957...)

### sections Table (85 active)
- id: uuid PK, page_id: uuid FK→website_pages, section_type: text FK→section_types.key
- display_order: integer (unique per page), is_active: boolean, config: jsonb, anchor: text
- FK: page_sections_page_id_fkey, sections_section_type_id_fkey

### section_types Table (18 canonical, all active)
- key: text PK (canonical identifier), name: text, scope_mode: inline|column|global
- source_table: text (null for inline), scope_column: text (page_id for column scope)
- renderer: component name, page_flag: page key guard|null

### Hierarchy: website_pages (1:N) → sections (1:N) → section_types