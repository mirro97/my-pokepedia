'use client';

import NoSearchResult from '@/components/pokemon/NoSearchResult';
import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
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
  if (isError) return <LoadError onRetry={onRetry} />;

  if (isLoading) return <PokemonGrid isLoading />;

  if (hasNoResults) return <NoSearchResult onReset={onReset} />;

  return (
    <PokemonGrid>
      {matchedNames.map((name) => (
        <PokemonCard key={name} pokemonIndex={name} />
      ))}
    </PokemonGrid>
  );
}
