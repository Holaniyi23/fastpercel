import { describe, expect, it } from 'vitest';
import {
  isValidEmail,
  isValidPhone,
  isValidZip,
  isPositiveNumber,
  isValidUrl,
  getFileExtension,
  isValidResumeFile,
  MAX_RESUME_MB,
} from '@/utils/validation';
import { bytesToBase64 } from '@/services/formService';

describe('isValidZip', () => {
  it('accepts 5 digits', () => {
    expect(isValidZip('12345')).toBe(true);
    expect(isValidZip(' 90210 ')).toBe(true);
  });
  it('rejects non 5-digit values', () => {
    expect(isValidZip('1234')).toBe(false);
    expect(isValidZip('123456')).toBe(false);
    expect(isValidZip('abcde')).toBe(false);
  });
});

describe('isValidEmail', () => {
  it('validates emails', () => {
    expect(isValidEmail('a@b.com')).toBe(true);
    expect(isValidEmail('bad')).toBe(false);
    expect(isValidEmail('a@b')).toBe(false);
  });
});

describe('isValidPhone', () => {
  it('validates phone numbers', () => {
    expect(isValidPhone('1234567890')).toBe(true);
    expect(isValidPhone('+1 (555) 123-4567')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
  });
});

describe('isPositiveNumber', () => {
  it('checks positive numbers', () => {
    expect(isPositiveNumber(1)).toBe(true);
    expect(isPositiveNumber(0)).toBe(false);
    expect(isPositiveNumber(-3)).toBe(false);
    expect(isPositiveNumber(Number.NaN)).toBe(false);
  });
});

describe('isValidUrl', () => {
  it('allows empty (optional) and valid http(s) urls', () => {
    expect(isValidUrl('')).toBe(true);
    expect(isValidUrl('https://example.com')).toBe(true);
    expect(isValidUrl('ftp://example.com')).toBe(false);
    expect(isValidUrl('not a url')).toBe(false);
  });
});

describe('getFileExtension', () => {
  it('returns lowercase extension', () => {
    expect(getFileExtension('resume.PDF')).toBe('pdf');
    expect(getFileExtension('noext')).toBe('');
  });
});

describe('isValidResumeFile', () => {
  const makeFile = (name: string, sizeBytes: number) => {
    const bytes = new Uint8Array(sizeBytes);
    return new File([bytes], name, { type: 'application/pdf' });
  };

  it('accepts pdf/doc/docx under the size limit', () => {
    expect(isValidResumeFile(makeFile('resume.pdf', 1024))).toBeNull();
    expect(isValidResumeFile(makeFile('resume.doc', 1024))).toBeNull();
    expect(isValidResumeFile(makeFile('resume.docx', 1024))).toBeNull();
  });

  it('rejects disallowed extensions', () => {
    expect(isValidResumeFile(makeFile('resume.exe', 1024))).toMatch(/PDF, DOC, or DOCX/);
  });

  it('rejects files larger than the limit', () => {
    const tooBig = makeFile('resume.pdf', (MAX_RESUME_MB + 1) * 1024 * 1024);
    expect(isValidResumeFile(tooBig)).toMatch(/5 MB/);
  });
});

describe('bytesToBase64', () => {
  it('encodes bytes to base64 (no data-url prefix)', () => {
    const bytes = new Uint8Array([0x68, 0x69, 0x21]); // "hi!"
    expect(bytesToBase64(bytes)).toBe(Buffer.from('hi!').toString('base64'));
    expect(bytesToBase64(new Uint8Array([]))).toBe('');
  });
});