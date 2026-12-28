'use client';

import Link from 'next/link';
import { useState } from 'react';
import PokemonAbilities from '@/components/pokemon/PokemonAbilities';
import PokemonDamageTaken from '@/components/pokemon/PokemonDamageTaken';
import PokemonEvolution from '@/components/pokemon/PokemonEvolution';
import PokemonGenerationGallery from '@/components/pokemon/PokemonGenerationGallery';
import PokemonHoloCard from '@/components/pokemon/PokemonHoloCard';
import PokemonStats from '@/components/pokemon/PokemonStats';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import BackLink from '@/components/ui/BackLink';
import Button, { getButtonClassName } from '@/components/ui/Button';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { TOTAL_POKEMON } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { useMotionPermission } from '@/hooks/useMotionPermission';
import type { PokemonDetailType, PokemonForm, PokemonSpecies } from '@/lib/types';
import { getAnimatedSpriteUrl, getLocalizedPokemonInfo, type SpritePose } from '@/lib/utils';

const POSES = [
  { value: 'front_default', label: 'poseFront' },
  { value: 'back_default', label: 'poseBack' },
  { value: 'front_shiny', label: 'poseShiny' },
  { value: 'front_female', label: 'poseFemale' },
] as const satisfies { value: SpritePose; label: string }[];

interface PokemonDetailBoxProps {
  pokemonInfo: PokemonDetailType;
  pokemonSpeciesInfo: PokemonSpecies;
  pokemonFormInfo?: PokemonForm;
}

export default function PokemonDetailBox({
  pokemonInfo,
  pokemonSpeciesInfo,
  pokemonFormInfo,
}: PokemonDetailBoxProps) {
  const language = useLang();
  const translate = useDictionary();
  const [pose, setPose] = useState<SpritePose>('front_default');
  const { permission, request } = useMotionPermission();

  const { name, description } = getLocalizedPokemonInfo(
    pokemonInfo,
    pokemonSpeciesInfo,
    language,
    pokemonFormInfo,
  );
  const genus = pokemonSpeciesInfo.genera.find(
    (genera) => genera.language.name === language,
  )?.genus;
  const number = pokemonSpeciesInfo.id;
  const poseOptions = POSES.filter(({ value }) => getAnimatedSpriteUrl(pokemonInfo, value)).map(
    ({ value, label }) => ({ value, label: translate(label) }),
  );

  return (
    <div className="pb-20 pt-4">
      <div className="mb-5 flex items-center justify-between">
        <BackLink href={`/${language}`}>{translate('backToList')}</BackLink>
        <nav className="-mr-3 flex gap-1">
          {number > 1 && (
            <Link
              href={`/${language}/pokemon/${number - 1}`}
              className={getButtonClassName('ghost')}
            >
              {translate('previous')}
            </Link>
          )}
          {number < TOTAL_POKEMON && (
            <Link
              href={`/${language}/pokemon/${number + 1}`}
              className={getButtonClassName('ghost')}
            >
              {translate('next')}
            </Link>
          )}
        </nav>
      </div>

      <div className="grid items-start gap-9 md:grid-cols-[300px_minmax(0,1fr)] md:gap-10 lg:gap-14">
        <div className="mx-auto w-full max-w-[280px] md:sticky md:top-[84px] md:max-w-none">
          <PokemonHoloCard
            size="detail"
            name={name}
            number={number}
            types={pokemonInfo.types}
            spriteUrl={getAnimatedSpriteUrl(pokemonInfo, pose)}
            followsDevice={permission === 'granted'}
          />
          {poseOptions.length > 1 && (
            <div className="mt-4">
              <SegmentedControl
                label={translate('pose')}
                options={poseOptions}
                value={pose}
                onChange={setPose}
              />
            </div>
          )}
          {permission === 'prompt' && (
            <div className="mt-3 flex justify-center">
              <Button variant="outline" onClick={request}>
                {translate('tiltCard')}
              </Button>
            </div>
          )}
        </div>

        <div>
          <h1 className="break-keep text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">
            {name}
          </h1>
          <p className="mt-1 text-muted-foreground">{genus}</p>
          <p className="mt-4 max-w-[32em] break-keep text-base leading-relaxed">{description}</p>
          <dl className="mt-5 flex gap-8">
            <div>
              <dt className="text-sm text-muted-foreground">{translate('height')}</dt>
              <dd className="text-base font-semibold">{pokemonInfo.height / 10}m</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">{translate('weight')}</dt>
              <dd className="text-base font-semibold">{pokemonInfo.weight / 10}kg</dd>
            </div>
          </dl>
          <PokemonStats stats={pokemonInfo.stats} mainType={pokemonInfo.types[0].type.name} />
          <PokemonAbilities abilities={pokemonInfo.abilities} />
          <PokemonDamageTaken types={pokemonInfo.types} />
          <PokemonEvolution
            chainUrl={pokemonSpeciesInfo.evolution_chain?.url}
            currentSpecies={pokemonSpeciesInfo.name}
          />
          <PokemonGenerationGallery versions={pokemonInfo.sprites.versions} />
        </div>
      </div>
    </div>
  );
}
