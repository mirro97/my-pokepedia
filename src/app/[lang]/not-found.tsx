'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { getButtonClassName } from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { useLang } from '@/hooks/useLang';

export default function NotFoundPage() {
  const language = useLang();
  const translate = useDictionary();

  return (
    <EmptyState title={translate('pageNotFound')} description={translate('pageNotFoundHint')}>
      <Link href={`/${language}`} className={getButtonClassName('outline')}>
        {translate('searchAll')}
      </Link>
    </EmptyState>
  );
}
