'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeGuideLink from '@/components/type/TypeGuideLink';
import type { PokemonTypeName } from '@/constants/pokemon';
import type { TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import { type AttackDirection, getTypeMatchupChanges, getTypeMatchups } from '@/lib/typeChart';

const MATCHUP_LABELS = {
  double: 'typeGuideDamageDouble',
  half: 'typeGuideDamageHalf',
  none: 'typeGuideDamageNone',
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
  const matchups = getTypeMatchups(type, eraId, direction);
  const changes = getTypeMatchupChanges(type, eraId, direction);

  return (
    <div>
      <h3 className="font-semibold">
        {translate(direction === 'attack' ? 'typeGuideAttack' : 'typeGuideDefense')}
      </h3>
      <dl className="divide-y">
        {(['double', 'half', 'none'] as const).map((key) => (
          <div key={key} className="grid grid-cols-[92px_1fr] gap-3 py-3 text-sm">
            <dt className="font-semibold">{translate(MATCHUP_LABELS[key])}</dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-muted-foreground">
              {matchups[key].length > 0
                ? matchups[key].map((other) => (
                    <TypeGuideLink key={other} type={other} language={language} eraId={eraId} />
                  ))
                : translate('typeGuideNone')}
            </dd>
          </div>
        ))}
        {changes.length > 0 && (
          <div className="grid grid-cols-[92px_1fr] gap-3 py-3 text-sm">
            <dt className="break-keep font-semibold">{translate('typeGuideChanges')}</dt>
            <dd className="space-y-1.5 text-muted-foreground">
              {changes.map(({ type: other, before, after }) => (
                <div key={other} className="flex flex-wrap items-center gap-x-2">
                  <TypeGuideLink type={other} language={language} eraId={eraId} />
                  {before === null
                    ? translate('typeGuideNewType')
                    : `${translate(DAMAGE_LABELS[before])} → ${translate(DAMAGE_LABELS[after])}`}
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
      <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
        <TypeMatchupList type={type} eraId={eraId} direction="attack" />
        <TypeMatchupList type={type} eraId={eraId} direction="defense" />
      </div>
    </section>
  );
}
