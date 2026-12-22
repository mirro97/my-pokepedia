'use client';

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
  const { data: pokemonInfo } = usePokemon(pokemonIndex);
  const { data: speciesInfo, isError: isSpeciesError } = usePokemonSpecies(
    pokemonInfo?.species.name,
  );
  const { data: formInfo, isLoading: isFormLoading } = usePokemonForm(pokemonInfo);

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
