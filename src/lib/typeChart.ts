import {
  POKEMON_TYPE_LABELS_KO,
  POKEMON_TYPE_LIST,
  type PokemonTypeName,
} from '@/constants/pokemon';
import { LATEST_TYPE_ERA_ID, TYPE_CHART, TYPE_ERAS, type TypeEraId } from '@/constants/typeChart';

export type AttackDirection = 'attack' | 'defense';

interface TypeMatchups {
  double: PokemonTypeName[];
  half: PokemonTypeName[];
  none: PokemonTypeName[];
}

interface TypeMatchupChange {
  type: PokemonTypeName;
  // 이전 시기에 없던 타입은 null
  before: number | null;
  after: number;
}

export const isPokemonTypeName = (value: string): value is PokemonTypeName =>
  (POKEMON_TYPE_LIST as readonly string[]).includes(value);

export const isTypeInEra = (type: PokemonTypeName, eraId: TypeEraId): boolean =>
  TYPE_CHART[eraId][type] !== undefined;

// 공격 타입이 방어 타입에게 주는 피해 배율
export const getTypeMultiplier = (
  eraId: TypeEraId,
  attacker: PokemonTypeName,
  defender: PokemonTypeName,
): number => TYPE_CHART[eraId][attacker]?.[defender] ?? 1;

// 해당 시기에 한 타입이 공격하거나 공격받을 때의 상성
export const getTypeMatchups = (
  type: PokemonTypeName,
  eraId: TypeEraId,
  direction: AttackDirection,
): TypeMatchups => {
  const findBy = (multiplier: number) =>
    POKEMON_TYPE_LIST.filter((other) => {
      if (!isTypeInEra(other, eraId)) return false;
      return (
        (direction === 'attack'
          ? getTypeMultiplier(eraId, type, other)
          : getTypeMultiplier(eraId, other, type)) === multiplier
      );
    });
  return { double: findBy(2), half: findBy(0.5), none: findBy(0) };
};

// 최신 시리즈에서 이 속성들을 가진 포켓몬이 받는 피해. 1배는 빼고 큰 배율부터
export const getDamageTaken = (
  types: PokemonTypeName[],
): { multiplier: number; types: PokemonTypeName[] }[] =>
  [4, 2, 0.5, 0.25, 0]
    .map((multiplier) => ({
      multiplier,
      types: POKEMON_TYPE_LIST.filter(
        (attacker) =>
          types.reduce(
            (total, type) => total * getTypeMultiplier(LATEST_TYPE_ERA_ID, attacker, type),
            1,
          ) === multiplier,
      ),
    }))
    .filter((group) => group.types.length > 0);

// 바로 이전 시기와 비교해 달라진 상성
export const getTypeMatchupChanges = (
  type: PokemonTypeName,
  eraId: TypeEraId,
  direction: AttackDirection,
): TypeMatchupChange[] => {
  const previousEra = TYPE_ERAS[TYPE_ERAS.findIndex((era) => era.id === eraId) - 1];
  if (!previousEra || !isTypeInEra(type, previousEra.id)) return [];

  return POKEMON_TYPE_LIST.filter((other) => isTypeInEra(other, eraId)).flatMap((other) => {
    const [attacker, defender] = direction === 'attack' ? [type, other] : [other, type];
    const after = getTypeMultiplier(eraId, attacker, defender);
    const before = isTypeInEra(other, previousEra.id)
      ? getTypeMultiplier(previousEra.id, attacker, defender)
      : null;
    return (before ?? 1) === after ? [] : [{ type: other, before, after }];
  });
};

export const getTypeLabel = (type: string, language: string): string =>
  language === 'ko'
    ? (POKEMON_TYPE_LABELS_KO[type] ?? type)
    : type.charAt(0).toUpperCase() + type.slice(1);
