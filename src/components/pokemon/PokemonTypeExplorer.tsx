'use client';

import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import StickyTypeFilter from '@/components/pokemon/StickyTypeFilter';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { useLang } from '@/hooks/useLang';
import { usePokemonByType } from '@/hooks/useQueries';
import { getTypeLabel } from '@/lib/typeChart';

const PAGE_SIZE = 20;

interface PokemonTypeExplorerProps {
  type: string;
}

export default function PokemonTypeExplorer({ type }: PokemonTypeExplorerProps) {
  const language = useLang();
  const translate = useDictionary();
  const { data: typedPokemonList, isLoading } = usePokemonByType(type);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [sentinelRef] = useInView({
    onChange: (inView) => {
      if (inView) {
        setVisibleCount((prev) => prev + PAGE_SIZE);
      }
    },
  });

  const allPokemon = typedPokemonList?.pokemon ?? [];

  return (
    <div className="pb-20 pt-2 md:pt-5">
      <StickyTypeFilter selectedType={type}>
        <h1 className="truncate text-xl font-bold leading-tight tracking-tight">
          {getTypeLabel(type, language)} {translate('pokemon')}
        </h1>
      </StickyTypeFilter>
      <PokemonGrid
        isLoading={isLoading}
        sentinelRef={visibleCount < allPokemon.length ? sentinelRef : undefined}
      >
        {allPokemon.slice(0, visibleCount).map(({ pokemon }) => (
          <PokemonCard key={pokemon.name} pokemonIndex={pokemon.name} />
        ))}
      </PokemonGrid>
    </div>
  );
}
