'use client';

import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import type { PokemonDetailType } from '@/lib/types';

interface PokemonNameSearchResultProps {
  isLoading: boolean;
  hasNoResults: boolean;
  searchResults: PokemonDetailType[];
  onReset: () => void;
}

export default function PokemonNameSearchResult({
  isLoading,
  hasNoResults,
  searchResults,
  onReset,
}: PokemonNameSearchResultProps) {
  const translate = useDictionary();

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

  if (searchResults.length > 0) {
    return (
      <PokemonGrid>
        {searchResults.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemonIndex={pokemon.name} />
        ))}
      </PokemonGrid>
    );
  }

  return null;
}
