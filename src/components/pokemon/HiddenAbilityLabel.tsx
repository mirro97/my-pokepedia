'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';

export default function HiddenAbilityLabel() {
  const translate = useDictionary();

  return (
    <span className="inline-block whitespace-nowrap rounded bg-accent px-1.5 text-xs font-medium leading-5 text-muted-foreground">
      {translate('hiddenAbility')}
    </span>
  );
}
