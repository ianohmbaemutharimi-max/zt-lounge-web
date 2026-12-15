# ZT Lounge — Database Page & Section Relationships

## 1.1 Database Hierarchy

### website_pages Table (10 active)
- id: uuid PK, name: text, slug: text UNIQUE, is_active: boolean
- Rows: home, conference, contact, events, grooming-care, lounge, restaurant, restaurant-menu, vip

### sections Table (85 active)
- id: uuid PK, page_id: uuid FK→website_pages, section_type: text FK→section_types.key
- display_order: integer (unique per page), is_active: boolean, config: jsonb, anchor: text
- FK constraints: page_sections_page_id_fkey, sections_section_type_id_fkey

### section_types Table (18 canonical, all active)
- key: text PK (canonical identifier), name: text, scope_mode: inline|column|global
- source_table: text (null for inline), scope_column: text (page_id for column scope)
- renderer: component name, page_flag: text|null (page key guard)

### Hierarchy: website_pages (1:N) sections (1:N) section_types