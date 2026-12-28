'use client';

import HiddenAbilityLabel from '@/components/pokemon/HiddenAbilityLabel';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeTag from '@/components/type/TypeTag';
import TypeWindow from '@/components/type/TypeWindow';
import CloseButton from '@/components/ui/CloseButton';
import { useLang } from '@/hooks/useLang';
import {
  getAbilityDamageChanges,
  getLocalizedText,
  getPokedexName,
  type TeamMember,
} from '@/lib/team';
import type { PokedexAbility } from '@/lib/types';
import { getSpriteUrl } from '@/lib/utils';

interface TeamMemberCardProps {
  member: TeamMember;
  abilities: PokedexAbility[];
  onAbilityChange: (abilityId: string) => void;
  onRemove: () => void;
}

export default function TeamMemberCard({
  member,
  abilities,
  onAbilityChange,
  onRemove,
}: TeamMemberCardProps) {
  const language = useLang();
  const translate = useDictionary();
  const { pokemon, abilityId } = member;
  const name = getPokedexName(pokemon, language);
  const findAbility = (id: string) => abilities.find((ability) => ability.id === id);
  const getAbilityName = (id: string) => {
    const ability = findAbility(id);
    return ability ? getLocalizedText(ability.name, language) : id;
  };
  const selectedAbility = findAbility(abilityId);
  const damageChanges = getAbilityDamageChanges(pokemon.types, abilityId);

  return (
    <div className="surface-card flex h-full gap-3 p-2 min-[400px]:gap-3.5">
      <TypeWindow
        type={pokemon.types[0]}
        spriteUrl={getSpriteUrl(pokemon.pokemonId)}
        className="h-[92px] w-20 min-[400px]:h-[124px] min-[400px]:w-[108px]"
      />
      <div className="min-w-0 flex-1 pb-1 pt-1">
        <div className="flex items-start justify-between gap-1">
          <p className="break-keep font-galmuri text-[15px] leading-tight">{name}</p>
          <div className="-mt-1">
            <CloseButton
              label={translate('teamRemove').replace('{value}', name)}
              onClick={onRemove}
            />
          </div>
        </div>
        <div className="mt-1 flex flex-wrap gap-x-2.5">
          {pokemon.types.map((type) => (
            <TypeTag key={type} type={type} language={language} />
          ))}
        </div>
        <fieldset className="mt-2.5">
          <legend className="text-[13px] font-medium text-muted-foreground">
            {translate('abilities')}
          </legend>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {pokemon.abilities.map(({ id, isHidden }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === abilityId}
                onClick={() => onAbilityChange(id)}
                className="inline-flex items-center gap-1.5 break-keep rounded-md border border-input px-2 py-1 text-left text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground aria-pressed:border-foreground aria-pressed:text-foreground"
              >
                {getAbilityName(id)}
                {isHidden && <HiddenAbilityLabel />}
              </button>
            ))}
          </div>
        </fieldset>
        {selectedAbility && (
          <p className="mt-1.5 break-keep pr-1 text-[13px] leading-snug text-muted-foreground">
            {getLocalizedText(selectedAbility.description, language)}
          </p>
        )}
        {damageChanges.length > 0 && (
          <ul aria-label={translate('teamAbilityEffect')} className="mt-2 space-y-1">
            {damageChanges.map(({ before, after, attackers }) => (
              <li
                key={`${before}-${after}`}
                className="flex flex-wrap items-center gap-x-2 text-sm font-semibold"
              >
                {attackers.map((attacker) => (
                  <TypeTag key={attacker} type={attacker} language={language} />
                ))}
                <span className="whitespace-nowrap tabular-nums">{`×${before} → ×${after}`}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
