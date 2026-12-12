--- Additive migration: add new columns to website_pages and business_settings
--- STEP 1: Add new columns to website_pages (ADDITIVE ONLY, no drops/renames)

ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS nav_label text;
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS nav_group text;
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS nav_order int;
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS show_in_nav boolean DEFAULT false;
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS route_path text;
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS footer_groups text[] DEFAULT '{}';
ALTER TABLE public.website_pages ADD COLUMN IF NOT EXISTS footer_order int;

--- Add new column to business_settings (ADDITIVE ONLY)

ALTER TABLE public.business_settings ADD COLUMN IF NOT EXISTS footer_blurb text;

--- UPDATE website_pages with nav, route, and footer data ---

-- home: nav_order=1, route_path="/"
UPDATE public.website_pages SET nav_label = 'Home', nav_order = 1, route_path = '/' WHERE slug = 'home';

-- restaurant: nav_group='experiences', nav_order=1 within group, route_path="/experiences/restaurant"
UPDATE public.website_pages SET nav_group = 'experiences', nav_order = 1, route_path = '/experiences/restaurant' WHERE slug = 'restaurant';

-- restaurant-menu: nav_group='experiences', nav_order=2, route_path="/experiences/restaurant-menu"
UPDATE public.website_pages SET nav_group = 'experiences', nav_order = 2, route_path = '/experiences/restaurant-menu' WHERE slug = 'restaurant-menu';

-- lounge: nav_group='experiences', nav_order=3, route_path="/experiences/lounge"
UPDATE public.website_pages SET nav_group = 'experiences', nav_order = 3, route_path = '/experiences/lounge' WHERE slug = 'lounge';

-- vip: nav_group='experiences', nav_order=4, route_path="/experiences/vip"
UPDATE public.website_pages SET nav_group = 'experiences', nav_order = 4, route_path = '/experiences/vip' WHERE slug = 'vip';

-- events: nav_group='business', nav_order=1, route_path="/business/events"
UPDATE public.website_pages SET nav_group = 'business', nav_order = 1, route_path = '/business/events' WHERE slug = 'events';

-- conference: nav_group='business', nav_order=2, route_path="/business/conference"
UPDATE public.website_pages SET nav_group = 'business', nav_order = 2, route_path = '/business/conference' WHERE slug = 'conference';

-- grooming-care: nav_group='business', nav_order=3, route_path="/business/grooming-care", nav_label="Auto Spa"
UPDATE public.website_pages SET nav_group = 'business', nav_order = 3, route_path = '/business/grooming-care', nav_label = 'Auto Spa' WHERE slug = 'grooming-care';

-- contact: nav_group='contact', nav_order=1, route_path="/contact"
UPDATE public.website_pages SET nav_group = 'contact', nav_order = 1, route_path = '/contact' WHERE slug = 'contact';

-- gallery: nav_group='contact', nav_order=2, route_path="/gallery"
UPDATE public.website_pages SET nav_group = 'contact', nav_order = 2, route_path = '/gallery' WHERE slug = 'gallery';

-- global: stays show_in_nav=false (already default), no changes to existing columns

--- Update business_settings with footer_blurb ---

UPDATE public.business_settings SET footer_blurb = 'Experience premium hospitality at ZT Lounge Meru — fine dining, exclusive lounges, pool table entertainment, Auto Spa, and world-class service in Milimani.' WHERE id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';