'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeChangeSection from '@/components/type/TypeChangeSection';
import TypeIcon from '@/components/type/TypeIcon';
import TypeMatchupSection from '@/components/type/TypeMatchupSection';
import TypePopularSection from '@/components/type/TypePopularSection';
import TypeSection from '@/components/type/TypeSection';
import type { PokemonTypeName } from '@/constants/pokemon';
import { LATEST_TYPE_ERA_ID, TYPE_ERAS, TYPE_LEGACY_DAMAGE_CLASS } from '@/constants/typeChart';
import { TYPE_GUIDES } from '@/constants/typeGuide';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel, isTypeInEra } from '@/lib/typeChart';

const ERA_LABELS = {
  gen1: { name: 'typeGuideEraGen1', games: 'typeGuideEraGen1Games' },
  gen2to5: { name: 'typeGuideEraGen2to5', games: 'typeGuideEraGen2to5Games' },
  gen6plus: { name: 'typeGuideEraGen6plus', games: 'typeGuideEraGen6plusGames' },
} as const;

const ROLE_LABELS = {
  attack: 'typeGuideRoleAttack',
  defense: 'typeGuideRoleDefense',
  balance: 'typeGuideRoleBalance',
} as const;

interface TypeGuideDetailProps {
  type: PokemonTypeName;
}

export default function TypeGuideDetail({ type }: TypeGuideDetailProps) {
  const language = useLang();
  const translate = useDictionary();
  const era = useSearchParams().get('era');
  const eraId =
    TYPE_ERAS.find(({ id }) => id === era && isTypeInEra(type, id))?.id ?? LATEST_TYPE_ERA_ID;
  const guide = TYPE_GUIDES[type];
  const traits = eraId === LATEST_TYPE_ERA_ID ? guide.traits : [];
  const legacyClass = TYPE_LEGACY_DAMAGE_CLASS[type];

  return (
    <div className="w-full max-w-screen-lg mx-auto py-24 px-4 sm:px-12 flex-1 space-y-6">
      <Link href={`/${language}/types`} className="text-brand font-semibold">
        ← {translate('typeGuideBack')}
      </Link>

      <section className="p-5 bg-white rounded-2xl shadow-md">
        <div className="flex items-center gap-3">
          <TypeIcon type={type} />
          <h1 className="text-2xl font-bold">{getTypeLabel(type, language)}</h1>
        </div>
        <div className="mt-4 text-sm text-brand">{translate('typeGuideLatestBasis')}</div>
        <div className="mt-1 text-base">{guide.summary[language]}</div>
        <div className="mt-4 font-semibold">
          {translate('typeGuideRole')}: {translate(ROLE_LABELS[guide.role])}
        </div>
        <div className="mt-1 text-sm text-brand">{translate('typeGuideRoleNote')}</div>
      </section>

      <fieldset className="grid grid-cols-3 gap-2">
        <legend className="sr-only">{translate('typeGuideEra')}</legend>
        {TYPE_ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            disabled={!isTypeInEra(type, era.id)}
            aria-pressed={era.id === eraId}
            onClick={() => window.history.replaceState(null, '', `?era=${era.id}`)}
            className={`px-2 py-3 rounded-xl shadow-md disabled:opacity-40 disabled:cursor-not-allowed ${
              era.id === eraId ? 'bg-brand text-white' : 'bg-white'
            }`}
          >
            <span className="font-bold">{translate(ERA_LABELS[era.id].name)}</span>
            <span className="mt-1 text-xs">{translate(ERA_LABELS[era.id].games)}</span>
          </button>
        ))}
      </fieldset>

      <div className="grid gap-6 md:grid-cols-2">
        <TypeMatchupSection type={type} eraId={eraId} direction="attack" />
        <TypeMatchupSection type={type} eraId={eraId} direction="defense" />
      </div>

      <TypeChangeSection type={type} eraId={eraId} />

      <TypePopularSection type={type} eraId={eraId} />

      {(traits.length > 0 || legacyClass) && (
        <TypeSection title={translate('typeGuideTraits')}>
          <ul className="mt-3 pl-5 list-disc space-y-2">
            {traits.map((trait) => (
              <li key={trait.en}>{trait[language]}</li>
            ))}
            {legacyClass && (
              <li>
                {translate(
                  legacyClass === 'physical' ? 'typeGuideLegacyPhysical' : 'typeGuideLegacySpecial',
                )}
              </li>
            )}
          </ul>
        </TypeSection>
      )}

      <Link
        href={`/${language}/pokemon/type/${type}`}
        className="w-fit mx-auto text-white bg-accent py-3 px-6 rounded-lg hover:bg-accent-hover"
      >
        {translate('typeGuideViewPokemon')}
      </Link>
    </div>
  );
}
