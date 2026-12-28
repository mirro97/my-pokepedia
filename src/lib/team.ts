import {
  ABILITY_TYPE_MULTIPLIERS,
  WEAKNESS_ONLY_ABILITY,
  WEAKNESS_REDUCING_ABILITIES,
  WEAKNESS_REDUCING_MULTIPLIER,
} from '@/constants/abilityDamage';
import { POKEMON_TYPE_LIST, type PokemonTypeName } from '@/constants/pokemon';
import type { Locale } from '@/lib/i18n/config';
import type { SavedMember } from '@/lib/teamStorage';
import { getCombinedMultiplier } from '@/lib/typeChart';
import type { LocalizedText, PokedexPokemon } from '@/lib/types';
import { getFormDisplayName, isNumericOnly } from '@/lib/utils';

export const MAX_TEAM_SIZE = 6;
// 원본에는 배틀 전용이라는 표시가 없지만 팀에 넣을 수 없는 무한다이노(무한다이맥스)와 메테노(코어)
const UNAVAILABLE_POKEMON_IDS = ['eternatus-eternamax', 'minior-red'];

export interface TeamMember {
  key: string;
  pokemon: PokedexPokemon;
  abilityId: string;
}

interface TeamDamage {
  type: PokemonTypeName;
  // typeMultiplier는 특성을 빼고 속성만으로 계산한 배율
  damages: { member: TeamMember; typeMultiplier: number; multiplier: number }[];
}

export const getLocalizedText = (text: LocalizedText, language: Locale): string =>
  text[language] ?? text.en ?? '';

// 기본 모습은 목록과 같이 포켓몬 이름만 쓴다
export const getPokedexName = (
  { name, form, isBase }: PokedexPokemon,
  language: Locale,
): string => {
  const baseName = getLocalizedText(name, language);
  return isBase ? baseName : getFormDisplayName(baseName, form, language);
};

// 데이터가 바뀌어 없어진 포켓몬은 빼고, 없어진 특성은 첫 특성으로 바꾼다
export const getTeamMembers = (
  savedMembers: SavedMember[],
  pokemonList: PokedexPokemon[],
): TeamMember[] =>
  savedMembers
    .flatMap(({ key, pokemonId, abilityId }) => {
      const pokemon = pokemonList.find(({ id }) => id === pokemonId);
      if (!pokemon) return [];
      const hasAbility = pokemon.abilities.some(({ id }) => id === abilityId);
      return { key, pokemon, abilityId: hasAbility ? abilityId : pokemon.abilities[0].id };
    })
    .slice(0, MAX_TEAM_SIZE);

// 메가진화처럼 배틀 중에만 바뀌는 모습은 팀에 넣을 수 없다
export const isTeamPokemon = ({ id, isBattleOnly }: PokedexPokemon): boolean =>
  !isBattleOnly && !UNAVAILABLE_POKEMON_IDS.includes(id);

// 고른 속성을 하나라도 가진 포켓몬을 찾고, 많이 가진 포켓몬을 앞에 둔다
export const filterByTypes = (
  pokemonList: PokedexPokemon[],
  selectedTypes: PokemonTypeName[],
): PokedexPokemon[] => {
  if (selectedTypes.length === 0) return pokemonList;
  const countMatches = ({ types }: PokedexPokemon) =>
    types.filter((type) => selectedTypes.includes(type)).length;
  return pokemonList
    .filter((pokemon) => countMatches(pokemon) > 0)
    .sort((a, b) => countMatches(b) - countMatches(a));
};

// Farfetch’d나 Flabébé처럼 특수 문자가 든 이름도 쉽게 찾도록 글자와 숫자만 남긴다
const normalizeSearchText = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[^\p{L}\p{N}]/gu, '')
    .normalize('NFC')
    .toLowerCase();

// 이름이 검색어로 시작하는 포켓몬을 먼저 보여준다
export const searchTeamPokemon = (
  pokemonList: PokedexPokemon[],
  input: string,
  language: Locale,
): PokedexPokemon[] => {
  const query = normalizeSearchText(input);
  // 기호만 입력하면 찾을 글자가 남지 않는다
  if (!query && input.trim()) return [];
  if (isNumericOnly(query))
    return pokemonList.filter(({ speciesId }) => speciesId === Number(query));

  return pokemonList
    .map((pokemon) => ({
      pokemon,
      // 한국어 화면에서 영어 이름으로도 찾는다
      index: Math.min(
        ...[getPokedexName(pokemon, language), pokemon.id]
          .map((name) => normalizeSearchText(name).indexOf(query))
          .filter((index) => index >= 0),
      ),
    }))
    .filter(({ index }) => index !== Infinity)
    .sort((a, b) => a.index - b.index)
    .map(({ pokemon }) => pokemon);
};

const getDamageMultiplier = (
  attacker: PokemonTypeName,
  types: PokemonTypeName[],
  abilityId: string,
): number => {
  const multiplier = getCombinedMultiplier(attacker, types);
  if (abilityId === WEAKNESS_ONLY_ABILITY) return multiplier > 1 ? multiplier : 0;
  if (WEAKNESS_REDUCING_ABILITIES.includes(abilityId))
    return multiplier > 1 ? multiplier * WEAKNESS_REDUCING_MULTIPLIER : multiplier;
  return multiplier * (ABILITY_TYPE_MULTIPLIERS[abilityId]?.[attacker] ?? 1);
};

interface AbilityDamageChange {
  before: number;
  after: number;
  attackers: PokemonTypeName[];
}

// 특성이 없을 때와 비교해 받는 피해가 달라지는 공격 속성을 변화가 같은 것끼리 묶는다
export const getAbilityDamageChanges = (
  types: PokemonTypeName[],
  abilityId: string,
): AbilityDamageChange[] => {
  const changes: AbilityDamageChange[] = [];
  for (const attacker of POKEMON_TYPE_LIST) {
    const before = getCombinedMultiplier(attacker, types);
    const after = getDamageMultiplier(attacker, types, abilityId);
    if (before === after) continue;

    const sameChange = changes.find((change) => change.before === before && change.after === after);
    if (sameChange) sameChange.attackers.push(attacker);
    else changes.push({ before, after, attackers: [attacker] });
  }
  return changes;
};

export const getTeamDamages = (members: TeamMember[]): TeamDamage[] =>
  POKEMON_TYPE_LIST.map((type) => ({
    type,
    damages: members.map((member) => ({
      member,
      typeMultiplier: getCombinedMultiplier(type, member.pokemon.types),
      multiplier: getDamageMultiplier(type, member.pokemon.types, member.abilityId),
    })),
  }));

// 버티는 포켓몬보다 약한 포켓몬이 많은 공격 속성. 차이가 큰 것부터
export const getTeamWeaknesses = (teamDamages: TeamDamage[]) =>
  teamDamages
    .map(({ type, damages }) => ({
      type,
      weak: damages.filter(({ multiplier }) => multiplier > 1),
      resist: damages.filter(({ multiplier }) => multiplier < 1),
    }))
    .filter(({ weak, resist }) => weak.length > resist.length)
    .sort((a, b) => b.weak.length - b.resist.length - (a.weak.length - a.resist.length));
