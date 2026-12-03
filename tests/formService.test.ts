import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  submitContact,
  submitQuote,
  FormServiceError,
  type ContactPayload,
} from '@/services/formService';

const env = import.meta.env as unknown as Record<string, string | undefined>;

const baseContact: ContactPayload = {
  type: 'contact',
  turnstileToken: 'token',
  website: '',
  name: 'Test User',
  email: 'test@example.com',
  phone: '555-123-4567',
  company: 'Acme',
  interest: 'support',
  message: 'Hello',
};

function jsonResponse(body: unknown, ok = true) {
  return {
    ok,
    json: async () => body,
  } as unknown as Response;
}

beforeEach(() => {
  env.VITE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/TEST/exec';
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('formService', () => {
  it('posts as text/plain and returns the reference id', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse({ ok: true, referenceId: 'FP-MSG-2026-000001' }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const result = await submitContact(baseContact);

    expect(result.referenceId).toBe('FP-MSG-2026-000001');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe('POST');
    expect((init.headers as Record<string, string>)['Content-Type']).toContain('text/plain');
  });

  it('throws a rejected error when the script returns ok:false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(jsonResponse({ ok: false, error: 'Verification failed.' })),
    );

    await expect(submitContact(baseContact)).rejects.toMatchObject({
      code: 'rejected',
    });
  });

  it('retries once on a network failure then succeeds', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new TypeError('network down'))
      .mockResolvedValueOnce(jsonResponse({ ok: true, referenceId: 'FP-QTE-2026-000002' }));
    vi.stubGlobal('fetch', fetchMock);

    const result = await submitQuote({
      type: 'quote',
      turnstileToken: 'token',
      website: '',
      pickupZip: '12345',
      deliveryZip: '90210',
      weight: 5,
      length: 0,
      width: 0,
      height: 0,
      speed: 'ground',
      packages: 1,
      addons: [],
      estimate: 8.6,
      email: 'a@b.com',
    });

    expect(result.referenceId).toBe('FP-QTE-2026-000002');
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('throws not-configured when the URL is missing', async () => {
    env.VITE_APPS_SCRIPT_URL = '';
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    await expect(submitContact(baseContact)).rejects.toBeInstanceOf(FormServiceError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});