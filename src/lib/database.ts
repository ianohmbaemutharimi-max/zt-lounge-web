import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database.types';

// Configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Create client for browser usage (SSR/CSR)
export function createSupabaseClient() {
  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

// Create client for server components
export function createServerClient() {
  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

// Create client for API routes
export function createApiClient() {
  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

// Create client for server-side rendering
export function createServerSideClient() {
  return createClient<Database>(supabaseUrl, supabaseAnonKey);
}

// Export types
export type { Database };
export type { TablesInsert, TablesUpdate, Tables } from '@/types/database.types';