'use client';
import { useParams } from 'next/navigation';
import { defaultLocale, type Locale } from '@/lib/i18n/config';

export const useLang = (): Locale => {
  const params = useParams();
  return (params?.lang as Locale) ?? defaultLocale;
};
