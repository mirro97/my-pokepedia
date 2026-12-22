'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import TypeMatchupSection from '@/components/type/TypeMatchupSection';
import TypePopularSection from '@/components/type/TypePopularSection';
import BackLink from '@/components/ui/BackLink';
import { getButtonClassName } from '@/components/ui/Button';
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
  const legacyClass = TYPE_LEGACY_DAMAGE_CLASS[type];

  return (
    <div className="pb-20 pt-4">
      <BackLink href={`/${language}/types`}>{translate('typeGuideBack')}</BackLink>

      <div className="mb-3 mt-5 flex items-center gap-2">
        <TypeIcon type={type} className="size-11 text-type" />
        <h1 className="text-[28px] font-bold leading-tight tracking-tight">
          {getTypeLabel(type, language)}
        </h1>
      </div>
      <p className="max-w-[36em] break-keep text-lg font-medium">{guide.summary[language]}</p>
      <ul className="mt-3 max-w-[44em] list-disc space-y-1.5 break-keep pl-4 text-muted-foreground">
        <li>
          {translate('typeGuideRole')}:{' '}
          <b className="font-semibold text-foreground">{translate(ROLE_LABELS[guide.role])}</b>.{' '}
          {translate('typeGuideRoleNote')}
        </li>
        {guide.traits.map((trait) => (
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
      <p className="mt-3 text-[13px] text-muted-foreground">{translate('typeGuideLatestBasis')}</p>

      <fieldset className="scrollbar-hidden mt-10 flex min-w-0 gap-6 overflow-x-auto border-b p-1 pb-0">
        <legend className="sr-only">{translate('typeGuideEra')}</legend>
        {TYPE_ERAS.map((era) => (
          <button
            key={era.id}
            type="button"
            disabled={!isTypeInEra(type, era.id)}
            aria-pressed={era.id === eraId}
            onClick={() => window.history.replaceState(null, '', `?era=${era.id}`)}
            className="whitespace-nowrap border-b-2 border-transparent pb-2.5 text-left text-muted-foreground enabled:hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-foreground aria-pressed:text-foreground"
          >
            <span className="block font-semibold">{translate(ERA_LABELS[era.id].name)}</span>
            <span className="text-[13px]">{translate(ERA_LABELS[era.id].games)}</span>
          </button>
        ))}
      </fieldset>

      <TypeMatchupSection type={type} eraId={eraId} />
      <TypePopularSection type={type} eraId={eraId} />

      <Link
        href={`/${language}/pokemon/type/${type}`}
        className={`mt-8 ${getButtonClassName('primary')}`}
      >
        {translate('typeGuideViewPokemon')}
      </Link>
    </div>
  );
}
