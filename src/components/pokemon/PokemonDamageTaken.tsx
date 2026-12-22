'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeGuideLink from '@/components/type/TypeGuideLink';
import Section from '@/components/ui/Section';
import { useLang } from '@/hooks/useLang';
import { getDamageTaken, isPokemonTypeName } from '@/lib/typeChart';
import type { PokemonType } from '@/lib/types';

interface PokemonDamageTakenProps {
  types: PokemonType[];
}

export default function PokemonDamageTaken({ types }: PokemonDamageTakenProps) {
  const language = useLang();
  const translate = useDictionary();
  const damageTaken = getDamageTaken(types.map(({ type }) => type.name).filter(isPokemonTypeName));

  return (
    <Section title={translate('damageTaken')}>
      <dl>
        {damageTaken.map(({ multiplier, types: attackers }) => (
          <div key={multiplier} className="grid grid-cols-[84px_1fr] gap-3 py-2">
            <dt className="font-semibold">
              {multiplier === 0
                ? translate('typeGuideDamageNone')
                : language === 'ko'
                  ? `${multiplier}배`
                  : `×${multiplier}`}
            </dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1.5">
              {attackers.map((type) => (
                <TypeGuideLink key={type} type={type} language={language} />
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
