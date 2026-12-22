'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeWindow from '@/components/type/TypeWindow';
import Section from '@/components/ui/Section';
import type { PokemonTypeName } from '@/constants/pokemon';
import { POPULAR_POKEMON, POPULAR_POKEMON_SOURCE } from '@/constants/popularPokemon';
import type { TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import { getSpriteUrl } from '@/lib/utils';

const BASIS_LABELS = {
  gen1: 'typeGuidePopularGen1',
  gen2to5: 'typeGuidePopularGen5',
  gen6plus: 'typeGuidePopularGen9',
} as const;

interface TypePopularSectionProps {
  type: PokemonTypeName;
  eraId: TypeEraId;
}

export default function TypePopularSection({ type, eraId }: TypePopularSectionProps) {
  const language = useLang();
  const translate = useDictionary();
  const sourceMonth = new Date(POPULAR_POKEMON_SOURCE.month).toLocaleDateString(language, {
    year: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
  const popularPokemon = POPULAR_POKEMON[eraId][type] ?? [];

  return (
    <Section title={translate('typeGuidePopular')}>
      <p className="-mt-2 break-keep text-muted-foreground">
        {translate(BASIS_LABELS[eraId])} {translate('typeGuidePopularNote')}
      </p>
      {popularPokemon.length > 0 ? (
        <ol className="scrollbar-hidden -mx-4 mt-4 grid auto-cols-[136px] grid-flow-col gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid-flow-row md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
          {popularPokemon.map((pokemon) => (
            <li key={pokemon.pokemonId}>
              <Link
                href={`/${language}/pokemon/${pokemon.pokemonId}`}
                className="flex h-full flex-col rounded-xl border bg-card p-2 text-center shadow-sm hover:bg-accent"
              >
                <TypeWindow
                  type={type}
                  spriteUrl={getSpriteUrl(pokemon.pokemonId)}
                  className="mb-2 h-[120px]"
                />
                <span className="break-keep font-galmuri text-[15px]">
                  {pokemon.name[language]}
                </span>
                <span className="text-sm text-muted-foreground">{pokemon.usage}%</span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-4">{translate('typeGuidePopularNone')}</p>
      )}
      <details className="mt-4 text-sm break-keep">
        <summary className="w-fit cursor-pointer font-semibold">
          {translate('typeGuidePopularFormats')}
        </summary>
        <dl className="mt-3 grid gap-4 text-muted-foreground sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-foreground">{translate('typeGuidePopularSingle')}</dt>
            <dd className="mt-1">{translate('typeGuidePopularSingleText')}</dd>
          </div>
          <div>
            <dt className="font-semibold text-foreground">{translate('typeGuidePopularDouble')}</dt>
            <dd className="mt-1">{translate('typeGuidePopularDoubleText')}</dd>
          </div>
        </dl>
      </details>
      <a
        href={POPULAR_POKEMON_SOURCE.url}
        target="_blank"
        rel="noreferrer"
        className="-mx-1.5 mt-3.5 block w-fit rounded-md px-1.5 py-0.5 text-[13px] text-muted-foreground hover:bg-accent"
      >
        {translate('typeGuidePopularSource')} Smogon, {sourceMonth}
      </a>
    </Section>
  );
}
