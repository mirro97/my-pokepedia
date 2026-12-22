'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeGuideLink from '@/components/type/TypeGuideLink';
import type { PokemonTypeName } from '@/constants/pokemon';
import type { TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import {
  type AttackDirection,
  getTypeMatchupChanges,
  getTypeMatchups,
  isNewTypeInEra,
} from '@/lib/typeChart';

const MATCHUP_LABELS = {
  attack: {
    title: 'typeGuideAttack',
    double: 'typeGuideAttackDouble',
    half: 'typeGuideAttackHalf',
    none: 'typeGuideAttackNone',
  },
  defense: {
    title: 'typeGuideDefense',
    double: 'typeGuideDefenseDouble',
    half: 'typeGuideDefenseHalf',
    none: 'typeGuideDefenseNone',
  },
} as const;

const DAMAGE_LABELS: Record<number, keyof Dictionary> = {
  2: 'typeGuideDamageDouble',
  1: 'typeGuideDamageNormal',
  0.5: 'typeGuideDamageHalf',
  0: 'typeGuideDamageNone',
};

interface TypeMatchupSectionProps {
  type: PokemonTypeName;
  eraId: TypeEraId;
}

interface TypeMatchupListProps extends TypeMatchupSectionProps {
  direction: AttackDirection;
}

function TypeMatchupList({ type, eraId, direction }: TypeMatchupListProps) {
  const language = useLang();
  const translate = useDictionary();
  const labels = MATCHUP_LABELS[direction];
  const matchups = getTypeMatchups(type, eraId, direction);
  const changes = getTypeMatchupChanges(type, eraId, direction);

  return (
    <div className="rounded-xl border bg-card px-4 pb-1.5 pt-4 shadow-sm md:px-5">
      <h3 className="mb-1 font-semibold">{translate(labels.title)}</h3>
      <dl className="divide-y">
        {(['double', 'half', 'none'] as const).map((key) => (
          <div key={key} className="space-y-1.5 py-3 text-sm">
            <dt className="text-muted-foreground">{translate(labels[key])}</dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-muted-foreground">
              {matchups[key].length > 0
                ? matchups[key].map((other) => (
                    <span key={other} className="inline-flex items-center gap-1">
                      <TypeGuideLink type={other} language={language} eraId={eraId} />
                      {isNewTypeInEra(other, eraId) && (
                        <span className="rounded bg-foreground px-1 text-[10px] font-bold leading-4 text-background">
                          NEW
                        </span>
                      )}
                    </span>
                  ))
                : translate('typeGuideNone')}
            </dd>
          </div>
        ))}
        {changes.length > 0 && (
          <div className="space-y-1.5 py-3 text-sm">
            <dt className="break-keep text-muted-foreground">{translate('typeGuideChanges')}</dt>
            <dd className="space-y-1.5 text-muted-foreground">
              {changes.map(({ type: other, before, after }) => (
                <div key={other} className="flex flex-wrap items-center gap-x-2">
                  <TypeGuideLink type={other} language={language} eraId={eraId} />
                  {`${translate(DAMAGE_LABELS[before])} → ${translate(DAMAGE_LABELS[after])}`}
                </div>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}

export default function TypeMatchupSection({ type, eraId }: TypeMatchupSectionProps) {
  const translate = useDictionary();

  return (
    <section className="mt-7">
      <h2 className="mb-4 text-base font-semibold">{translate('typeGuideMatchups')}</h2>
      <div className="grid gap-3 md:grid-cols-2 md:gap-4">
        <TypeMatchupList type={type} eraId={eraId} direction="attack" />
        <TypeMatchupList type={type} eraId={eraId} direction="defense" />
      </div>
    </section>
  );
}
