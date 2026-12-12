--- Add RLS policies for content management tables
--- Date: 2026-12-08
--- Purpose: Add Row Level Security policies for content management tables

-- Enable RLS on content management tables
ALTER TABLE public.menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cross_sell_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_layouts ENABLE ROW LEVEL SECURITY;

-- RLS policy for menu_items: users can only view active menu items
CREATE POLICY "View active menu items" ON public.menu_items
    FOR SELECT USING (is_active = true);

-- RLS policy for cross_sell_items: users can only view active cross-sell items
CREATE POLICY "View active cross-sell items" ON public.cross_sell_items
    FOR SELECT USING (is_active = true);

-- RLS policy for faqs: users can only view active FAQs
CREATE POLICY "View active FAQs" ON public.faqs
    FOR SELECT USING (is_active = true);

-- RLS policy for room_layouts: users can only view active room layouts
CREATE POLICY "View active room layouts" ON public.room_layouts
    FOR SELECT USING (is_active = true);

-- Note: Additional policies for insert, update, and delete operations can be added
-- when authentication and authorization systems are implemented