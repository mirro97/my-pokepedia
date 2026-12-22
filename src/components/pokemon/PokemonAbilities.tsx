'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import Section from '@/components/ui/Section';
import { useLang } from '@/hooks/useLang';
import { useNamedResource } from '@/hooks/useQueries';
import type { PokemonAbility, PokemonAbilities as PokemonAbilitySlot } from '@/lib/types';
import { findLocalizedName } from '@/lib/utils';

// 가장 최근 시리즈의 설명을 쓴다
const getAbilityDescription = (ability: PokemonAbility | undefined, language: string) =>
  ability?.flavor_text_entries
    .filter((entry) => entry.language.name === language)
    .at(-1)
    ?.flavor_text.replace(/\s+/g, ' ');

function AbilityItem({ slot }: { slot: PokemonAbilitySlot }) {
  const language = useLang();
  const translate = useDictionary();
  const { data, isError } = useNamedResource<PokemonAbility>(slot.ability.url);
  const name =
    findLocalizedName(data?.names, language) ?? (data || isError ? slot.ability.name : '');

  return (
    <div className="min-h-[46px]">
      <dt className="flex items-center gap-2 font-semibold">
        {name}
        {slot.is_hidden && (
          <span className="rounded bg-accent px-1.5 text-xs font-medium leading-5 text-muted-foreground">
            {translate('hiddenAbility')}
          </span>
        )}
      </dt>
      <dd className="mt-0.5 break-keep text-muted-foreground">
        {getAbilityDescription(data, language)}
      </dd>
    </div>
  );
}

interface PokemonAbilitiesProps {
  abilities: PokemonAbilitySlot[];
}

export default function PokemonAbilities({ abilities }: PokemonAbilitiesProps) {
  const translate = useDictionary();

  return (
    <Section title={translate('abilities')}>
      <dl className="space-y-3.5">
        {abilities.map((slot) => (
          <AbilityItem key={slot.slot} slot={slot} />
        ))}
      </dl>
    </Section>
  );
}
