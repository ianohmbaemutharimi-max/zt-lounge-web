import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Creates a fresh Supabase server client for read-only operations on each request.
 * Uses the anonymous/public key and relies on RLS policies for access control.
 * WI-7: Removed cachedClient to ensure fresh client per request in serverless environments.
 */
export async function getSupabaseServerReadOnly() {
  const cookieStore = await cookies();
  
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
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