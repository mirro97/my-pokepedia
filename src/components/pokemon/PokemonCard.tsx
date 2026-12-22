'use client';

import Link from 'next/link';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import PokemonTypeLabel from '@/components/pokemon/PokemonTypeLabel';
import { useLang } from '@/hooks/useLang';
import { usePokemon, usePokemonForm, usePokemonSpecies } from '@/hooks/useQueries';
import type { PokemonType } from '@/lib/types';
import {
  extractIdFromUrl,
  getAnimatedSpriteUrl,
  getLocalizedPokemonInfo,
  hasAnimatedSprite,
} from '@/lib/utils';

interface PokemonCardProps {
  pokemonIndex: string;
}

export default function PokemonCard({ pokemonIndex }: PokemonCardProps) {
  const language = useLang();
  const { data: pokemonInfo } = usePokemon(pokemonIndex);
  const { data: speciesInfo } = usePokemonSpecies(pokemonInfo?.species?.name);
  const pokemonId = pokemonInfo?.id ?? pokemonIndex;
  const { data: formInfo, isLoading: isFormLoading } = usePokemonForm(pokemonInfo);
  const name =
    pokemonInfo && speciesInfo && !isFormLoading
      ? getLocalizedPokemonInfo(pokemonInfo, speciesInfo, language, formInfo).name
      : '';
  const spriteUrl = getAnimatedSpriteUrl(pokemonInfo);

  return (
    <div className="flex flex-col p-5 w-full bg-white rounded-2xl shadow-md">
      <Link href={`/${language}/pokemon/${pokemonId}`} className="flex flex-col">
        <div className="flex items-center text-base">
          <img
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
            alt="포켓볼"
          />
          <span className="font-galmuri">{name}</span>
        </div>
        <span className="font-galmuri">
          # {pokemonInfo ? extractIdFromUrl(pokemonInfo.species.url) : pokemonIndex}
        </span>
        <div className="p-5 h-[160px] flex items-center justify-center">
          <LazyLoadImage
            key={pokemonInfo?.id}
            src={spriteUrl}
            alt={pokemonInfo?.name}
            className="img-lazy"
            width={hasAnimatedSprite(pokemonInfo) ? 80 : 120}
            height={120}
          />
        </div>
      </Link>
      <div className="flex group is-card">
        {pokemonInfo?.types?.map((type: PokemonType) => (
          <PokemonTypeLabel key={type.type.name} typeData={type} />
        ))}
      </div>
    </div>
  );
}
