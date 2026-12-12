-- ZT LOUNGE - PHASE 5.3.1: VALIDATION FUNCTION SECURITY HARDENING
-- Migration: Harden validate_service_category_page_consistency function security
-- Date: 2026-12-07
-- Purpose: Change from SECURITY DEFINER to SECURITY INVOKER with explicit search path

-- 1. Drop existing function and its dependencies
DROP FUNCTION IF EXISTS public.validate_service_category_page_consistency() CASCADE;

-- 2. Create hardened function with SECURITY INVOKER and explicit search path
CREATE OR REPLACE FUNCTION public.validate_service_category_page_consistency()
RETURNS TRIGGER AS $$
BEGIN
    -- Check if service references a category from the same page
    IF NEW.category_id IS NOT NULL THEN
        IF EXISTS (
            SELECT 1 FROM public.service_categories 
            WHERE id = NEW.category_id AND page_id != NEW.page_id
        ) THEN
            RAISE EXCEPTION 'Service category must belong to the same page as the service';
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY INVOKER;

-- 3. Set explicit search path for the function (immutable)
ALTER FUNCTION public.validate_service_category_page_consistency() SET search_path = 'public';

-- 4. Recreate the trigger with the same functionality
CREATE TRIGGER services_category_page_consistency
BEFORE INSERT OR UPDATE ON public.services
FOR EACH ROW
EXECUTE FUNCTION public.validate_service_category_page_consistency();

-- 5. Verification tests (for manual verification)
-- Test 1: Invalid cross-page assignment should be rejected
-- Expected: ERROR: Service category must belong to the same page as the service
-- INSERT INTO public.services (name, slug, category_id, page_id, service_card_type_id) 
-- VALUES ('Test Invalid', 'test-invalid', '8dd6760b-c981-489d-8b01-69b917c68b16', 
--         'c9924d4c-93d2-4347-94da-d894a8bbb6af', 
--         '956626bb-2113-4373-8db8-07d52b426de9');

-- Test 2: Valid assignment should succeed
-- Expected: Success
-- INSERT INTO public.services (name, slug, category_id, page_id, service_card_type_id) 
-- VALUES ('Test Valid', 'test-valid', '8dd6760b-c981-489d-8b01-69b917c68b16', 
--         'da3c1c25-275f-4234-994e-c29ac67b4992', 
--         '956626bb-2113-4373-8db8-07d52b426de9');

-- 6. Security verification
-- Expected: Function should have:
-- - SECURITY INVOKER (not DEFINER)
-- - Explicit search_path = 'public'
-- - Same validation behavior
-- - Trigger enabled
-- - Existing RLS policies unchanged

-- 7. Final state verification
-- SELECT proname, prosecdef, proconfig 
-- FROM pg_proc 
-- WHERE proname = 'validate_service_category_page_consistency';

-- Expected results:
-- - prosecdef = false (SECURITY INVOKER)
-- - proconfig = ['search_path=public'] (explicit search path)
-- - Same validation logic preserved