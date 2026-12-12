import { classifySupabaseError, type SupabaseError } from "./client";

/**
 * Result of a standardized Supabase query.
 * Distinguishes between successful queries (with or without records)
 * and various failure modes.
 */
export type QueryResult<T> =
  | { kind: "success"; data: T[]; error: null; recordCount: number }
  | { kind: "empty"; data: T[]; error: null; recordCount: 0 }
  | { kind: "error"; data: null; error: SupabaseError; recordCount: 0 };

/**
 * Wraps a Supabase query with timeout and standardized error classification.
 *
 * @param queryFn - Async function that performs the Supabase query
 * @param timeoutMs - Request timeout in milliseconds (default: 10000)
 * @returns A QueryResult that distinguishes success/empty/error states
 */
export async function queryWithTimeout<T>(
  queryFn: () => Promise<{ data: T[] | null; error: unknown }>,
  timeoutMs = 10000,
): Promise<QueryResult<T>> {
  let timeoutId: NodeJS.Timeout | null = null;

  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(`Request timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  try {
    const result = await Promise.race([queryFn(), timeoutPromise]);
    if (timeoutId) clearTimeout(timeoutId);

    const { data, error } = result;

    if (error) {
      const { classified } = classifySupabaseError(error);
      return {
        kind: "error",
        data: null,
        error: classified,
        recordCount: 0,
      };
    }

    const records = data ?? [];
    if (records.length === 0) {
      return { kind: "empty", data: records as T[], error: null, recordCount: 0 };
    }

    return {
      kind: "success",
      data: records as T[],
      error: null,
      recordCount: records.length,
    };
  } catch (err: unknown) {
    if (timeoutId) clearTimeout(timeoutId);

    const { classified } = classifySupabaseError(err);
    return {
      kind: "error",
      data: null,
      error: classified,
      recordCount: 0,
    };
  }
}

/**
 * Logs a classified Supabase error with appropriate detail level.
 * Network and auth errors are logged as errors; not-found errors are logged as warnings.
 */
export function logSupabaseError(
  context: string,
  result: QueryResult<unknown>,
): void {
  if (result.kind !== "error") return;

  const { error } = result;
  const prefix = `[supabase.${context}]`;

  if (error.isNetworkError) {
    console.error(`${prefix} Network/connectivity failure: ${error.message}`);
  } else if (error.isAuthError) {
    console.error(`${prefix} Authentication failure: ${error.message}`);
  } else if (error.isNotFound) {
    console.warn(`${prefix} Resource not found: ${error.message}`);
  } else {
    console.error(`${prefix} Query error (${error.code}): ${error.message}`);
  }
}