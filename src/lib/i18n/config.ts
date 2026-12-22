export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ko';

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
