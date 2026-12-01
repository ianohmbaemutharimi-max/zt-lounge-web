import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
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
            const { expires: cookieExpires, ...optionsRest } = options;
            cookieStore.set({
              name,
              value,
              ...optionsRest,
              ...(cookieExpires instanceof Date
                ? { maxAge: Math.floor(cookieExpires.getTime() / 1000) }
                : { expires: cookieExpires }),
            });
          } catch {
            // The `set` method was called from a Server Component.
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            const { expires: cookieExpires, ...optionsRest } = options;
            cookieStore.set({
              name,
              value: "",
              ...optionsRest,
              ...(cookieExpires instanceof Date
                ? { maxAge: Math.floor(cookieExpires.getTime() / 1000) }
                : { expires: cookieExpires }),
            });
          } catch {
            // The `remove` method was called from a Server Component.
          }
        },
      },
    }
  );
}

/** Gets the authenticated profile ID and role from the Supabase session. */
export interface AdminAuthResult {
  profileId: string;
  role: "admin" | "super_admin" | null;
}

/** Wrapper for admin-only dashboard routes.
 *  - Rejects unauthenticated requests.
 *  - Rejects normal authenticated users without an allowed admin role.
 *  - Allows `admin` access.
 *  - Allows `super_admin` access. */
export function withAdminAuth(
  handler: (req: Request, auth: AdminAuthResult) => Promise<Response>
) {
  return async (req: Request) => {
    const supabase = createServerClient(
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

    // Get the session
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

    if (sessionError || !session) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Get the user's profile and role from the users table
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .single();

    if (profileError || !profile) {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    const allowedRoles = ["admin", "super_admin"];
    if (!allowedRoles.includes(profile.role)) {
      return new Response(JSON.stringify({ error: "Forbidden - admin role required" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    const authResult: AdminAuthResult = {
      profileId: session.user.id,
      role: profile.role,
    };

    return handler(req, authResult);
  };
}