import { createClient } from '@supabase/supabase-js';

const supa = createClient(
  'https://jczwilrysvnhcjzjztbi.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpjendpbHJ5c3ZuaGNqemp6dGJpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5NDEyNTAsImV4cCI6MjA5OTUxNzI1MH0.TooU0gjA4VcKsGBF07O1hpiCvJgACLxvZY09bukpXhw'
);

try {
  const { data, error } = await supa
    .from('website_pages')
    .select('*')
    .eq('slug', 'restaurant-menu')
    .eq('is_active', true)
    .single();

  if (error) {
    console.error('Supabase error:', error.message);
    console.error('Error code:', error.code);
  } else {
    console.log('Page found:', JSON.stringify(data, null, 2));
  }
} catch (err) {
  console.error('Exception:', err.message);
}