import { ApiError } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api/v1';

/**
 * Single wrapper for every call to the Laravel API.
 * Throws an ApiError with a readable message on failure.
 */
export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...((options.headers as Record<string, string>) ?? {}),
  };

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // non-JSON response (proxy error page, etc.)
  }

  if (!res.ok) {
    const err = (body ?? {}) as ApiError;
    throw new Error(err.message ?? `Request failed (${res.status})`);
  }

  return body as T;
}
