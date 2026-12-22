'use client';

import NoSearchResult from '@/components/pokemon/NoSearchResult';
import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import LoadError from '@/components/ui/LoadError';
import { usePokemon } from '@/hooks/useQueries';
import { getErrorStatus } from '@/lib/utils';

interface PokemonIdSearchResultProps {
  id: string;
  onReset: () => void;
}

export default function PokemonIdSearchResult({ id, onReset }: PokemonIdSearchResultProps) {
  const { error, isLoadingError, refetch } = usePokemon(id);

  if (isLoadingError) {
    return getErrorStatus(error) === 404 ? (
      <NoSearchResult onReset={onReset} />
    ) : (
      <LoadError onRetry={refetch} />
    );
  }

  return (
    <PokemonGrid>
      <PokemonCard pokemonIndex={id} />
    </PokemonGrid>
  );
}
