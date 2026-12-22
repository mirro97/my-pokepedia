'use client';

import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import type { PokemonDetailType } from '@/lib/types';
import { getErrorStatus } from '@/lib/utils';

interface PokemonIdSearchResultProps {
  status: string;
  error: Error | null;
  pages: (PokemonDetailType | { results: { name: string }[] })[];
  onReset: () => void;
}

export default function PokemonIdSearchResult({
  status,
  error,
  pages,
  onReset,
}: PokemonIdSearchResultProps) {
  const translate = useDictionary();

  if (status === 'pending') return <PokemonGrid isLoading />;

  if (status === 'error') {
    const isNotFound = getErrorStatus(error) === 404;
    return (
      <EmptyState
        title={translate(isNotFound ? 'noResults' : 'searchFailed')}
        description={translate(isNotFound ? 'noResultsHint' : 'searchFailedHint')}
      >
        <Button variant="outline" onClick={onReset}>
          {translate('searchAll')}
        </Button>
      </EmptyState>
    );
  }

  if (status === 'success') {
    return (
      <PokemonGrid>
        {pages.map((group) => {
          const name = 'name' in group ? group.name : (group.results?.[0]?.name ?? '');
          return <PokemonCard key={name} pokemonIndex={name} />;
        })}
      </PokemonGrid>
    );
  }

  return null;
}
