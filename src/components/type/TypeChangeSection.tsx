'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeChip from '@/components/type/TypeChip';
import TypeSection from '@/components/type/TypeSection';
import type { PokemonTypeName } from '@/constants/pokemon';
import { TYPE_ERAS, type TypeEraId } from '@/constants/typeChart';
import { useLang } from '@/hooks/useLang';
import { getTypeMatchupChanges } from '@/lib/typeChart';

interface TypeChangeSectionProps {
  type: PokemonTypeName;
  eraId: TypeEraId;
}

export default function TypeChangeSection({ type, eraId }: TypeChangeSectionProps) {
  const language = useLang();
  const translate = useDictionary();
  const changes = getTypeMatchupChanges(type, eraId);

  return (
    <TypeSection title={translate('typeGuideChanges')}>
      {!changes && (
        <div className="mt-3">
          {translate(eraId === TYPE_ERAS[0].id ? 'typeGuideFirstEra' : 'typeGuideIntroduced')}
        </div>
      )}
      {changes?.length === 0 && <div className="mt-3">{translate('typeGuideNoChanges')}</div>}
      {!!changes?.length && (
        <ul className="mt-3 space-y-3">
          {changes.map((change) => (
            <li
              key={`${change.direction}-${change.type}`}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="w-24 text-sm text-brand">
                {translate(change.direction === 'attack' ? 'typeGuideAttack' : 'typeGuideDefense')}
              </span>
              <TypeChip type={change.type} language={language} eraId={eraId} />
              <span>
                {change.before === null ? translate('typeGuideNewType') : `×${change.before}`}
                {' → '}
                <b>×{change.after}</b>
              </span>
            </li>
          ))}
        </ul>
      )}
    </TypeSection>
  );
}
