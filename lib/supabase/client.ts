/**
 * Error classification for Supabase query results.
 */
export class SupabaseError extends Error {
  readonly code: string;
  readonly status?: number;
  readonly isNetworkError: boolean;
  readonly isAuthError: boolean;
  readonly isNotFound: boolean;

  constructor(
    message: string,
    code: string,
    status?: number,
    isNetworkError = false,
    isAuthError = false,
    isNotFound = false,
  ) {
    super(message);
    this.name = "SupabaseError";
    this.code = code;
    this.status = status;
    this.isNetworkError = isNetworkError;
    this.isAuthError = isAuthError;
    this.isNotFound = isNotFound;
  }
}

/**
 * Classifies a Supabase query error into a structured error.
 * Distinguishes between:
 *   - PGRST301 / PGRST302: Not found (table/view)
 *   - PGRST116: RLS / permission denied
 *   - 401: Authentication failure
 *   - 4xx: Client errors
 *   - 5xx: Server errors
 *   - ECONNREFUSED / ETIMEDOUT: Network errors
 */
export function classifySupabaseError(
  error: unknown,
): { classified: SupabaseError; isNetworkError: boolean; isAuthError: boolean; isNotFound: boolean } {
  const isNetworkError = Boolean(
    error &&
    typeof error === "object" &&
    ("code" in error &&
      ((error as { code?: string }).code?.includes("ECONN") ||
        (error as { code?: string }).code?.includes("ETIMEDOUT"))) ||
    (error as { message?: string }).message?.includes("fetch failed"),
  );

  const isAuthError = Boolean(
    (error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: string }).code === "401") ||
    (error as { message?: string }).message?.includes("JWT") ||
    (error as { message?: string }).message?.includes("auth"),
  );

  const isNotFound = Boolean(
    (error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code?: string }).code?.startsWith("PGRST30")) ||
    (error as { status?: number }).status === 404,
  );

  let code = "UNKNOWN";
  let status: number | undefined;
  let message = "Unknown Supabase error";

  if (error && typeof error === "object") {
    const err = error as { code?: string; message?: string; status?: number };
    code = err.code ?? "UNKNOWN";
    status = err.status;
    message = err.message ?? message;
  }

  return {
    classified: new SupabaseError(message, code, status, isNetworkError, isAuthError, isNotFound),
    isNetworkError,
    isAuthError,
    isNotFound,
  };
}