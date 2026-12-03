import type { ApplicationRecord, ApplicationStatus } from '@/types';

const TOKEN_KEY = 'fp_admin_token';

export function getAdminToken(): string {
  return sessionStorage.getItem(TOKEN_KEY) ?? '';
}

export function setAdminToken(token: string): void {
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  sessionStorage.removeItem(TOKEN_KEY);
}

async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getAdminToken();
  const res = await fetch(path, {
    ...init,
    headers: {
      'x-admin-token': token,
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  });
  if (res.status === 401) {
    clearAdminToken();
    throw new Error('Unauthorized');
  }
  if (!res.ok) {
    throw new Error('Request failed');
  }
  return (await res.json()) as T;
}

export interface AdminListResponse {
  applications: ApplicationRecord[];
}

export async function login(token: string): Promise<boolean> {
  setAdminToken(token);
  try {
    await adminFetch<AdminListResponse>('/api/admin/applications');
    return true;
  } catch {
    clearAdminToken();
    return false;
  }
}

export function listApplications(): Promise<AdminListResponse> {
  return adminFetch<AdminListResponse>('/api/admin/applications');
}

export function updateStatus(
  referenceId: string,
  status: ApplicationStatus,
): Promise<{ ok: boolean }> {
  return adminFetch<{ ok: boolean }>(
    `/api/admin/applications/${referenceId}/status`,
    { method: 'PATCH', body: JSON.stringify({ status }) },
  );
}

export function resumeDownloadUrl(referenceId: string): string {
  return `/api/admin/applications/${referenceId}/resume`;
}

export function exportCsvUrl(): string {
  return '/api/admin/applications/export';
}