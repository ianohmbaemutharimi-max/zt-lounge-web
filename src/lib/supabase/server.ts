import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

let cachedClient: any | null = null;

/**
 * Creates a Supabase server client for read-only operations.
 * Uses the anonymous/public key and relies on RLS policies for access control.
 * Cached so that a fresh cookies() call is made on each request.
 */
export function getSupabaseServerReadOnly() {
  if (!cachedClient) {
    cachedClient = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          async get(name: string) {
            const cookieStore = await cookies();
            return cookieStore.get(name)?.value;
          },
          set(name: string, value: string, options: CookieOptions) {
            try {
              const { expires: cookieExpires, sameSite: cookieSameSite, ...optionsRest } = options;
              cookieStore.set({
                name,
                value,
                ...optionsRest,
                ...(cookieExpires instanceof Date
                  ? { maxAge: Math.floor(cookieExpires.getTime() / 1000) }
                  : { expires: cookieExpires }),
                ...(typeof cookieSameSite === 'string' ? { sameSite: cookieSameSite } : {}),
              });
            } catch {}
          },
          remove(name: string, options: CookieOptions) {
            try {
              const { expires: cookieExpires, sameSite: cookieSameSite, ...optionsRest } = options;
              cookieStore.set({
                name,
                value: "",
                ...optionsRest,
                ...(cookieExpires instanceof Date
                  ? { maxAge: Math.floor(cookieExpires.getTime() / 1000) }
                  : { expires: cookieExpires }),
                ...(typeof cookieSameSite === 'string' ? { sameSite: cookieSameSite } : {}),
              });
            } catch {}
          },
        },
      }
    );
  }
  return cachedClient;
}