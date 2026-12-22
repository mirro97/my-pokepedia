'use client';

import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import LoadError from '@/components/ui/LoadError';

interface PokemonNameSearchResultProps {
  isLoading: boolean;
  isError: boolean;
  hasNoResults: boolean;
  matchedNames: string[];
  onReset: () => void;
  onRetry: () => void;
}

export default function PokemonNameSearchResult({
  isLoading,
  isError,
  hasNoResults,
  matchedNames,
  onReset,
  onRetry,
}: PokemonNameSearchResultProps) {
  const translate = useDictionary();

  if (isError) return <LoadError onRetry={onRetry} />;

  if (isLoading) return <PokemonGrid isLoading />;

  if (hasNoResults) {
    return (
      <EmptyState title={translate('noResults')} description={translate('noResultsHint')}>
        <Button variant="outline" onClick={onReset}>
          {translate('searchAll')}
        </Button>
      </EmptyState>
    );
  }

  return (
    <PokemonGrid>
      {matchedNames.map((name) => (
        <PokemonCard key={name} pokemonIndex={name} />
      ))}
    </PokemonGrid>
  );
}
