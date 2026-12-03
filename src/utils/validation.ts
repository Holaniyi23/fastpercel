/** Client and shared validation helpers. */

export function isValidZip(value: string): boolean {
  return /^\d{5}$/.test(value.trim());
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isPositiveNumber(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function isValidUrl(value: string): boolean {
  if (!value.trim()) return true; // optional
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export const MAX_RESUME_MB = 5;
export const ALLOWED_RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];

export function getFileExtension(filename: string): string {
  const parts = filename.split('.');
  return parts.length > 1 ? parts.pop()!.toLowerCase() : '';
}

export function isValidResumeFile(file: File): string | null {
  const ext = getFileExtension(file.name);
  if (!ALLOWED_RESUME_EXTENSIONS.includes(ext)) {
    return 'Resume must be a PDF, DOC, or DOCX file.';
  }
  if (file.size > MAX_RESUME_MB * 1024 * 1024) {
    return `Resume must be ${MAX_RESUME_MB} MB or smaller.`;
  }
  return null;
}

export const COVER_LETTER_LIMIT = 2000;