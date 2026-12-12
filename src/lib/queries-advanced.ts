import { createServerClient } from './database';

// Section content selection queries
export async function getSectionContentSelections(sectionId: string) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('sections')
    .select(`
      id,
      title,
      section_type,
      content_selection_category_id,
      content_selection_card_type_id,
      content_selection_category: service_categories (
        id,
        name,
        slug,
        description
      ),
      content_selection_card_type: service_card_types (
        id,
        name,
        description,
        display_order
      )
    `)
    .eq('id', sectionId)
    .single();
  
  if (error) {
    console.error('Error fetching section content selections:', error);
    throw error;
  }
  
  return data;
}

// Media queries
export async function getMediaAssets() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('media_assets')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching media assets:', error);
    throw error;
  }
  
  return data;
}

// Testimonial queries
export async function getTestimonials(isFeatured: boolean = false) {
  const supabase = createServerClient();
  
  let query = supabase
    .from('testimonials')
    .select('*')
    .eq('is_visible', true);
  
  if (isFeatured) {
    query = query.eq('is_featured', true);
  }
  
  const { data, error } = await query.order('display_order');
  
  if (error) {
    console.error('Error fetching testimonials:', error);
    throw error;
  }
  
  return data;
}

// Section type queries
export async function getSectionTypes() {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('section_types')
    .select('*')
    .eq('is_active', true);
  
  if (error) {
    console.error('Error fetching section types:', error);
    throw error;
  }
  
  return data;
}

// Service queries
export async function getServicesByCategory(categoryId: string) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('services')
    .select(`
      *,
      category: service_categories (
        id,
        name,
        slug,
        description,
        display_order
      ),
      service_card_type: service_card_types (
        id,
        name,
        description,
        display_order
      )
    `)
    .eq('category_id', categoryId)
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching services by category:', error);
    throw error;
  }
  
  return data;
}

export async function getServicesByCardType(cardTypeId: string) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase
    .from('services')
    .select(`
      *,
      category: service_categories (
        id,
        name,
        slug,
        description,
        display_order
      ),
      service_card_type: service_card_types (
        id,
        name,
        description,
        display_order
      )
    `)
    .eq('service_card_type_id', cardTypeId)
    .eq('is_active', true)
    .order('display_order');
  
  if (error) {
    console.error('Error fetching services by card type:', error);
    throw error;
  }
  
  return data;
}

// Combined queries for section rendering
export async function getSectionContent(sectionId: string) {
  const section = await getSectionContentSelections(sectionId);
  
  if (!section) {
    return null;
  }
  
  let content: Array<unknown> = [];
  
  const typedSection = section as {
    content_selection_category_id: string | null;
    content_selection_card_type_id: string | null;
  };
  
  if (typedSection.content_selection_category_id && typedSection.content_selection_category_id !== null) {
    const services = await getServicesByCategory(typedSection.content_selection_category_id);
    content = services;
  } else if (typedSection.content_selection_card_type_id && typedSection.content_selection_card_type_id !== null) {
    const services = await getServicesByCardType(typedSection.content_selection_card_type_id);
    content = services;
  }
  
  return {
    section,
    content
  };
}