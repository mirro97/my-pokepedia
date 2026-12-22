'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';

export default function NoSearchResult({ onReset }: { onReset: () => void }) {
  const translate = useDictionary();

  return (
    <EmptyState title={translate('noResults')} description={translate('noResultsHint')}>
      <Button variant="outline" onClick={onReset}>
        {translate('searchAll')}
      </Button>
    </EmptyState>
  );
}
