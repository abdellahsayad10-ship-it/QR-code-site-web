import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function normalizeUrl(input: string) {
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      ok: false,
      value: '',
      error: 'الرجاء إدخال رابط أولاً',
    };
  }

  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(normalized);

    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname) {
      return {
        ok: false,
        value: '',
        error: 'الرابط المدخل غير صالح',
      };
    }

    return {
      ok: true,
      value: url.toString(),
      error: '',
    };
  } catch {
    return {
      ok: false,
      value: '',
      error: 'الرابط المدخل غير صالح',
    };
  }
}
