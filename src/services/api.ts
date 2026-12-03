import type { ApiResponse } from '@/types';

/**
 * Thin fetch wrapper around the JSON API. In dev, Vite proxies /api to the
 * Express server. In production the client and server are served from the
 * same origin (or PUBLIC_URL is used for absolute links).
 */
export async function postJson<T>(
  path: string,
  body: unknown,
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const json = (await res.json()) as ApiResponse<T>;
    if (!res.ok || !json.ok) {
      const error = json.ok === false ? json.error : 'Something went wrong.';
      const fields = json.ok === false ? json.fields : undefined;
      return { ok: false, error, fields };
    }
    return json;
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}

export async function postForm<T>(
  path: string,
  form: FormData,
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(path, { method: 'POST', body: form });
    const json = (await res.json()) as ApiResponse<T>;
    if (!res.ok || !json.ok) {
      const error = json.ok === false ? json.error : 'Something went wrong.';
      const fields = json.ok === false ? json.fields : undefined;
      return { ok: false, error, fields };
    }
    return json;
  } catch {
    return { ok: false, error: 'Network error. Please try again.' };
  }
}