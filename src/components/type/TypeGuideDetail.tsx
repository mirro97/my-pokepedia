'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import TypeMatchupSection from '@/components/type/TypeMatchupSection';
import TypePopularSection from '@/components/type/TypePopularSection';
import TypeWindow from '@/components/type/TypeWindow';
import BackLink from '@/components/ui/BackLink';
import { getButtonClassName } from '@/components/ui/Button';
import SegmentedControl from '@/components/ui/SegmentedControl';
import type { PokemonTypeName } from '@/constants/pokemon';
import { LATEST_TYPE_ERA_ID, TYPE_ERAS, TYPE_LEGACY_DAMAGE_CLASS } from '@/constants/typeChart';
import { TYPE_GUIDES, TYPE_MASCOT_IDS } from '@/constants/typeGuide';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel, isTypeInEra } from '@/lib/typeChart';
import { getAnimatedSpriteUrlById, getTypeColorStyle } from '@/lib/utils';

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

      <div className="mt-3 grid gap-5 md:grid-cols-[260px_minmax(0,1fr)] md:items-center md:gap-10">
        <TypeWindow
          type={type}
          spriteUrl={getAnimatedSpriteUrlById(TYPE_MASCOT_IDS[type])}
          className="h-44 md:h-[260px]"
        />
        <div>
          <div className="mb-2.5 flex items-center gap-1.5">
            <TypeIcon type={type} className="size-7 text-type" />
            <h1 className="text-xl font-bold leading-tight tracking-tight">
              {getTypeLabel(type, language)}
            </h1>
          </div>
          <p className="max-w-[36em] break-keep text-base font-medium md:text-lg">
            {guide.summary[language]}
          </p>
          <div
            className="type-tint mt-4 rounded-xl px-4 py-3.5 md:px-5 md:py-4"
            style={getTypeColorStyle(type)}
          >
            <ul className="list-disc space-y-1.5 break-keep pl-4">
              <li>
                {translate('typeGuideRole')}:{' '}
                <b className="font-semibold text-foreground">
                  {translate(ROLE_LABELS[guide.role])}
                </b>
                . {translate('typeGuideRoleNote')}
              </li>
              {guide.traits.map((trait) => (
                <li key={trait.en}>{trait[language]}</li>
              ))}
              {legacyClass && (
                <li>
                  {translate(
                    legacyClass === 'physical'
                      ? 'typeGuideLegacyPhysical'
                      : 'typeGuideLegacySpecial',
                  )}
                </li>
              )}
            </ul>
            <p className="mt-3 text-[13px] text-muted-foreground">
              {translate('typeGuideLatestBasis')}
            </p>
          </div>
          <Link
            href={`/${language}/pokemon/type/${type}`}
            className={`mt-5 ${getButtonClassName('outline')}`}
          >
            {translate('typeGuideViewPokemon')}
          </Link>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-x-4 gap-y-2 sm:flex-row sm:items-center">
        <div className="sm:w-[340px]">
          <SegmentedControl
            label={translate('typeGuideEra')}
            options={TYPE_ERAS.map(({ id }) => ({
              value: id,
              label: translate(ERA_LABELS[id].name),
              disabled: !isTypeInEra(type, id),
            }))}
            value={eraId}
            onChange={(id) => window.history.replaceState(null, '', `?era=${id}`)}
          />
        </div>
        <p className="text-sm text-muted-foreground">{translate(ERA_LABELS[eraId].games)}</p>
      </div>

      <TypeMatchupSection type={type} eraId={eraId} />
      <TypePopularSection type={type} eraId={eraId} />
    </div>
  );
}
