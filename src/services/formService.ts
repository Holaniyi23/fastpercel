/**
 * Form service — posts to a Google Apps Script Web App (no server).
 *
 * All requests are sent as `text/plain` JSON to avoid a CORS preflight.
 * The Apps Script saves to Google Sheets, stores resumes in Google Drive and
 * emails via Gmail. Every VITE_ value is public.
 */

const REQUEST_TIMEOUT_MS = 45_000;

function getAppsScriptUrl(): string | undefined {
  return import.meta.env.VITE_APPS_SCRIPT_URL;
}

export type FormServiceErrorCode =
  | 'not-configured'
  | 'network'
  | 'timeout'
  | 'rejected'
  | 'bad-response';

export class FormServiceError extends Error {
  code: FormServiceErrorCode;
  constructor(code: FormServiceErrorCode, message: string) {
    super(message);
    this.name = 'FormServiceError';
    this.code = code;
  }
}

export interface SubmitResult {
  referenceId: string;
}

export interface ResumePayload {
  name: string;
  mimeType: string;
  size: number;
  base64: string;
}

export interface ApplicationPayload {
  type: 'application';
  turnstileToken: string;
  website: string;
  positionSlug: string;
  positionTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  authorized: string;
  workArrangement: string;
  payRangeShown: string;
  experience: string;
  availability: string;
  source: string;
  roleQuestion: string;
  portfolioUrl: string;
  coverLetter: string;
  consent: boolean;
  resume: ResumePayload | null;
  coverLetterFile: ResumePayload | null;
}

export interface QuotePayload {
  type: 'quote';
  turnstileToken: string;
  website: string;
  pickupZip: string;
  deliveryZip: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  speed: string;
  packages: number;
  addons: string[];
  estimate: number;
  email: string;
}

export interface ContactPayload {
  type: 'contact';
  turnstileToken: string;
  website: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
}

export type AnyFormPayload = ApplicationPayload | QuotePayload | ContactPayload;

/** Convert raw bytes to a base64 string (no data-URL prefix). Pure & testable. */
export function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** Convert a File to a base64 string (no data-URL prefix) in the browser. */
export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new FormServiceError('bad-response', 'Could not read file.'));
    reader.onload = () => {
      const result = String(reader.result ?? '');
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.readAsDataURL(file);
  });
}

export async function buildResumePayload(file: File): Promise<ResumePayload> {
  const base64 = await fileToBase64(file);
  return {
    name: file.name,
    mimeType: file.type || 'application/octet-stream',
    size: file.size,
    base64,
  };
}

async function postToScript(payload: AnyFormPayload): Promise<SubmitResult> {
  const url = getAppsScriptUrl();
  if (!url) {
    throw new FormServiceError('not-configured', 'Forms are not configured yet.');
  }

  const body = JSON.stringify(payload);

  const attempt = async (): Promise<SubmitResult> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(url, {
        method: 'POST',
        // text/plain avoids a CORS preflight; Apps Script reads e.postData.contents.
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body,
        signal: controller.signal,
        redirect: 'follow',
      });
      const json = (await res.json()) as { ok?: boolean; referenceId?: string; error?: string };
      if (!res.ok || json.ok !== true || !json.referenceId) {
        throw new FormServiceError('rejected', json.error || 'Submission was rejected.');
      }
      return { referenceId: json.referenceId };
    } finally {
      clearTimeout(timer);
    }
  };

  try {
    return await attempt();
  } catch (err) {
    if (err instanceof FormServiceError) throw err;
    // Network failure or timeout — retry once automatically.
    const isTimeout = err instanceof DOMException && err.name === 'AbortError';
    if (isTimeout) {
      throw new FormServiceError('timeout', 'The request timed out. Please try again.');
    }
    try {
      return await attempt();
    } catch (retryErr) {
      if (retryErr instanceof FormServiceError) throw retryErr;
      const retryTimeout = retryErr instanceof DOMException && retryErr.name === 'AbortError';
      throw new FormServiceError(
        retryTimeout ? 'timeout' : 'network',
        retryTimeout
          ? 'The request timed out. Please try again.'
          : 'Network error. Please check your connection and try again.',
      );
    }
  }
}

export function submitApplication(payload: ApplicationPayload): Promise<SubmitResult> {
  return postToScript(payload);
}

export function submitQuote(payload: QuotePayload): Promise<SubmitResult> {
  return postToScript(payload);
}

export function submitContact(payload: ContactPayload): Promise<SubmitResult> {
  return postToScript(payload);
}