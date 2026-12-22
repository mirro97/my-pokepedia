'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeChip from '@/components/type/TypeChip';
import TypeSection from '@/components/type/TypeSection';
import type { PokemonTypeName } from '@/constants/pokemon';
import type { TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import { type AttackDirection, getTypeMatchups } from '@/lib/typeChart';

const MATCHUP_ROWS = {
  attack: [
    { key: 'double', label: 'typeGuideAttackDouble' },
    { key: 'half', label: 'typeGuideAttackHalf' },
    { key: 'none', label: 'typeGuideAttackNone' },
  ],
  defense: [
    { key: 'double', label: 'typeGuideDefenseDouble' },
    { key: 'half', label: 'typeGuideDefenseHalf' },
    { key: 'none', label: 'typeGuideDefenseNone' },
  ],
} as const;

interface TypeMatchupSectionProps {
  type: PokemonTypeName;
  eraId: TypeEraId;
  direction: AttackDirection;
}

export default function TypeMatchupSection({ type, eraId, direction }: TypeMatchupSectionProps) {
  const language = useLang();
  const translate = useDictionary();
  const matchups = getTypeMatchups(type, eraId, direction);

  return (
    <TypeSection title={translate(direction === 'attack' ? 'typeGuideAttack' : 'typeGuideDefense')}>
      <dl>
        {MATCHUP_ROWS[direction].map(({ key, label }) => (
          <div key={key} className="mt-4">
            <dt className="text-sm font-semibold text-brand">{translate(label)}</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {matchups[key].length > 0
                ? matchups[key].map((other) => (
                    <TypeChip key={other} type={other} language={language} eraId={eraId} />
                  ))
                : translate('typeGuideNone')}
            </dd>
          </div>
        ))}
      </dl>
    </TypeSection>
  );
}
