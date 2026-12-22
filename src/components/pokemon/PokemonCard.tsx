'use client';

import Link from 'next/link';
import PokemonCardSkeleton from '@/components/pokemon/PokemonCardSkeleton';
import PokemonHoloCard from '@/components/pokemon/PokemonHoloCard';
import { useLang } from '@/hooks/useLang';
import { usePokemon, usePokemonForm, usePokemonSpecies } from '@/hooks/useQueries';
import { extractIdFromUrl, getAnimatedSpriteUrl, getLocalizedPokemonInfo } from '@/lib/utils';

interface PokemonCardProps {
  pokemonIndex: string;
}

export default function PokemonCard({ pokemonIndex }: PokemonCardProps) {
  const language = useLang();
  const { data: pokemonInfo, isError } = usePokemon(pokemonIndex);
  const { data: speciesInfo, isError: isSpeciesError } = usePokemonSpecies(
    pokemonInfo?.species.name,
  );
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

  if (!pokemonInfo || (!speciesInfo && !isSpeciesError) || isFormLoading)
    return <PokemonCardSkeleton />;

  return (
    <PokemonHoloCard
      size="list"
      href={`/${language}/pokemon/${pokemonInfo.id}`}
      name={
        speciesInfo
          ? getLocalizedPokemonInfo(pokemonInfo, speciesInfo, language, formInfo).name
          : pokemonInfo.name
      }
      number={extractIdFromUrl(pokemonInfo.species.url)}
      types={pokemonInfo.types}
      spriteUrl={getAnimatedSpriteUrl(pokemonInfo)}
    />
  );
}
