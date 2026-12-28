'use client';

import Link from 'next/link';
import PokemonCardSkeleton from '@/components/pokemon/PokemonCardSkeleton';
import PokemonHoloCard from '@/components/pokemon/PokemonHoloCard';
import { useLang } from '@/hooks/useLang';
import { usePokemon, usePokemonForm } from '@/hooks/useQueries';
import { getSpeciesName } from '@/lib/speciesName';
import { extractIdFromUrl, getAnimatedSpriteUrl, getPokemonDisplayName } from '@/lib/utils';

interface PokemonCardProps {
  pokemonIndex: string;
}

export default function PokemonCard({ pokemonIndex }: PokemonCardProps) {
  const language = useLang();
  const { data: pokemonInfo, isError } = usePokemon(pokemonIndex);
  const { data: formInfo, isLoading: isFormLoading } = usePokemonForm(pokemonInfo);

  if (isError && !pokemonInfo)
    return (
      <Link
        href={`/${language}/pokemon/${pokemonIndex}`}
        className="holo-card flex w-full items-center justify-center rounded-xl border bg-card p-3 text-center font-semibold hover:bg-accent"
      >
        {pokemonIndex}
      </Link>
    );

  if (!pokemonInfo || isFormLoading) return <PokemonCardSkeleton />;

  return (
    <PokemonHoloCard
      size="list"
      href={`/${language}/pokemon/${pokemonInfo.id}`}
      name={getPokemonDisplayName(
        getSpeciesName(pokemonInfo.species, language),
        language,
        formInfo,
      )}
      number={extractIdFromUrl(pokemonInfo.species.url)}
      types={pokemonInfo.types}
      spriteUrl={getAnimatedSpriteUrl(pokemonInfo)}
    />
  );
}
