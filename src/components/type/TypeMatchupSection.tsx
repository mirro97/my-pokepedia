'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeChip from '@/components/type/TypeChip';
import TypeSection from '@/components/type/TypeSection';
import type { PokemonTypeName } from '@/constants/pokemon';
import type { TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import type { Dictionary } from '@/lib/i18n/dictionaries';
import { type AttackDirection, getTypeMatchupChanges, getTypeMatchups } from '@/lib/typeChart';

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
  const changes = getTypeMatchupChanges(type, eraId).filter(
    (change) => change.direction === direction,
  );

  return (
    <div>
      <h3 className="font-bold">{translate(labels.title)}</h3>
      <dl className="mt-3 space-y-4">
        {(['double', 'half', 'none'] as const).map((key) => (
          <div key={key}>
            <dt className="text-sm font-semibold text-brand">{translate(labels[key])}</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {matchups[key].length > 0
                ? matchups[key].map((other) => (
                    <TypeChip key={other} type={other} language={language} eraId={eraId} />
                  ))
                : translate('typeGuideNone')}
            </dd>
          </div>
        ))}
        {changes.length > 0 && (
          <div>
            <dt className="text-sm font-semibold text-brand">{translate('typeGuideChanges')}</dt>
            {changes.map(({ type: other, before, after }) => (
              <dd key={other} className="mt-2 flex items-center gap-2 text-sm">
                <TypeChip type={other} language={language} eraId={eraId} />
                {before === null
                  ? translate('typeGuideNewType')
                  : `${translate(DAMAGE_LABELS[before])} → ${translate(DAMAGE_LABELS[after])}`}
              </dd>
            ))}
          </div>
        )}
      </dl>
    </div>
  );
}

export default function TypeMatchupSection({ type, eraId }: TypeMatchupSectionProps) {
  const translate = useDictionary();

  return (
    <TypeSection title={translate('typeGuideMatchups')}>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <TypeMatchupList type={type} eraId={eraId} direction="attack" />
        <TypeMatchupList type={type} eraId={eraId} direction="defense" />
      </div>
    </TypeSection>
  );
}
