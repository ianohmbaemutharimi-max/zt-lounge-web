import { createServerClient } from './database';

// Page queries
export async function getPages() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('website_pages')
    .select('*')
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching pages:', error);
    throw error;
  }
  
  return data;
}

export async function getPageBySlug(slug: string) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('website_pages')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();
  
  if (error) {
    console.error('Error fetching page:', error);
    throw error;
  }
  
  return data;
}

// Section queries
export async function getPageSections(pageId: string) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .eq('page_id', pageId)
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching page sections:', error);
    throw error;
  }
  
  return data;
}

// Service queries
export async function getServiceCategories() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('service_categories')
    .select('*')
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching service categories:', error);
    throw error;
  }
  
  return data;
}

export async function getServiceCardTypes() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('service_card_types')
    .select('*')
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching service card types:', error);
    throw error;
  }
  
  return data;
}

export async function getServiceCategoryCardTypes() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('service_category_card_types')
    .select(`
      *,
      service_category: service_categories (
        id,
        name,
        slug,
        description
      ),
      service_card_type: service_card_types (
        id,
        name,
        description,
        display_order
      )
    `)
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching service category card types:', error);
    throw error;
  }
  
  return data;
}