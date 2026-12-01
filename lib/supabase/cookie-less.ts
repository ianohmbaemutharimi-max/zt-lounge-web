import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Creates a cookie-less Supabase client using @supabase/supabase-js.
 * This client does NOT call cookies(), so it is safe to use in statically
 * rendered / ISR pages without forcing dynamic rendering.
 */
export function createCookieLessClient() {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}