'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeSection from '@/components/type/TypeSection';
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
    <TypeSection title={translate('typeGuidePopular')}>
      <div className="mt-1 text-sm text-brand break-keep">
        {translate(BASIS_LABELS[eraId])} {translate('typeGuidePopularNote')}
      </div>
      {popularPokemon.length > 0 ? (
        <ol className="mt-3 grid grid-cols-2 sm:grid-cols-5 gap-2">
          {popularPokemon.map((pokemon) => (
            <li key={pokemon.pokemonId}>
              <Link
                href={`/${language}/pokemon/${pokemon.speciesId}`}
                className="flex flex-col items-center text-center"
              >
                <img src={getSpriteUrl(pokemon.pokemonId)} alt="" width={80} height={80} />
                <span className="font-semibold">{pokemon.name[language]}</span>
                <span className="text-sm text-brand">{pokemon.usage}%</span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-3">{translate('typeGuidePopularNone')}</div>
      )}
      <details className="mt-4 text-sm break-keep">
        <summary className="w-fit cursor-pointer font-semibold text-brand">
          {translate('typeGuidePopularFormats')}
        </summary>
        <dl className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="font-semibold">{translate('typeGuidePopularSingle')}</dt>
            <dd className="mt-1">{translate('typeGuidePopularSingleText')}</dd>
          </div>
          <div>
            <dt className="font-semibold">{translate('typeGuidePopularDouble')}</dt>
            <dd className="mt-1">{translate('typeGuidePopularDoubleText')}</dd>
          </div>
        </dl>
      </details>
      <a
        href={POPULAR_POKEMON_SOURCE.url}
        target="_blank"
        rel="noreferrer"
        className="mt-4 ml-auto w-fit text-xs text-brand hover:underline"
      >
        {translate('typeGuidePopularSource')} Smogon, {sourceMonth}
      </a>
    </TypeSection>
  );
}
