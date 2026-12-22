import type { Dictionary } from '@/lib/i18n/dictionaries';
import type { EvolutionDetail, PokemonBasic } from '@/lib/types';

export interface EvolutionLabel {
  key: keyof Dictionary;
  // 문구의 {value} 자리에 넣을 값. resource는 이름을 따로 조회해서 넣는다
  value?: number;
  typeName?: string;
  resource?: PokemonBasic;
}

export interface EvolutionMethod {
  item: PokemonBasic | null;
  labels: EvolutionLabel[];
}

const REGIONAL_FORM = /-(alola|galar|hisui|paldea)/;

const TRIGGER_KEYS: Record<string, keyof Dictionary> = {
  shed: 'evolutionShed',
  spin: 'evolutionSpin',
  'three-critical-hits': 'evolutionCriticalHits',
  'three-defeated-bisharp': 'evolutionDefeatBisharp',
  'gimmighoul-coins': 'evolutionGimmighoulCoins',
  'meltan-candies': 'evolutionMeltanCandies',
};

const TIME_KEYS: Record<string, keyof Dictionary> = {
  day: 'evolutionDay',
  night: 'evolutionNight',
  dusk: 'evolutionDusk',
  'full-moon': 'evolutionFullMoon',
};

const getStatKey = (relativeStats: number): keyof Dictionary => {
  if (relativeStats > 0) return 'evolutionAttackHigher';
  return relativeStats < 0 ? 'evolutionDefenseHigher' : 'evolutionAttackEqual';
};

const getEvolutionLabels = (detail: EvolutionDetail): EvolutionLabel[] => {
  const trigger = detail.trigger?.name ?? '';
  const labels: (EvolutionLabel | false | null)[] = [
    detail.min_level !== null && { key: 'evolutionLevel', value: detail.min_level },
    trigger === 'trade' && { key: detail.held_item ? 'evolutionTradeHolding' : 'evolutionTrade' },
    trigger === 'level-up' && !!detail.held_item && { key: 'evolutionLevelHolding' },
    TRIGGER_KEYS[trigger] !== undefined && { key: TRIGGER_KEYS[trigger] },
    detail.trade_species && { key: 'evolutionTradeFor', resource: detail.trade_species },
    detail.min_happiness !== null && { key: 'evolutionHappiness' },
    detail.min_beauty !== null && { key: 'evolutionBeauty' },
    detail.known_move && { key: 'evolutionKnownMove', resource: detail.known_move },
    detail.known_move_type && {
      key: 'evolutionKnownMoveType',
      typeName: detail.known_move_type.name,
    },
    detail.used_move && {
      key: detail.min_move_count === 20 ? 'evolutionUseMove' : 'evolutionUseMoveOften',
      resource: detail.used_move,
    },
    detail.party_species && { key: 'evolutionPartyWith', resource: detail.party_species },
    detail.party_type && { key: 'evolutionPartyWithType', typeName: detail.party_type.name },
    detail.min_steps !== null && { key: 'evolutionSteps', value: detail.min_steps },
    detail.min_damage_taken !== null && {
      key: trigger === 'recoil-damage' ? 'evolutionRecoil' : 'evolutionDamage',
      value: detail.min_damage_taken,
    },
    detail.relative_physical_stats !== null && {
      key: getStatKey(detail.relative_physical_stats),
    },
    detail.gender !== null && { key: detail.gender === 1 ? 'poseFemale' : 'evolutionMale' },
    TIME_KEYS[detail.time_of_day] !== undefined && { key: TIME_KEYS[detail.time_of_day] },
    detail.needs_overworld_rain && { key: 'evolutionRain' },
    detail.turn_upside_down && { key: 'evolutionUpsideDown' },
    detail.needs_multiplayer && { key: 'evolutionMultiplayer' },
    detail.location !== null && { key: 'evolutionLocation' },
  ];
  return labels.filter((label): label is EvolutionLabel => !!label);
};

const keepIfAny = <T>(items: T[], condition: (item: T) => boolean): T[] => {
  const kept = items.filter(condition);
  return kept.length > 0 ? kept : items;
};

// 버전마다 겹치는 진화 방법을 최신 기준으로 추린다
export const getEvolutionMethods = (details: EvolutionDetail[]): EvolutionMethod[] => {
  const defaults = keepIfAny(details, (detail) => detail.is_default);
  // 화면에는 기본 모습만 나오므로 알로라 라이츄 같은 지역 모습의 조건은 뺀다
  const baseForms = keepIfAny(
    defaults,
    (detail) => !REGIONAL_FORM.test(detail.evolved_pokemon_form?.name ?? ''),
  );
  // 자포코일처럼 옛 게임의 장소와 새 게임의 아이템이 함께 있으면 아이템만 남긴다
  const candidates = keepIfAny(baseForms, (detail) => !detail.location);
  // 냐오닉스처럼 암수가 같은 방법으로 진화하면 성별은 조건이 아니다
  const isBothGenders = new Set(candidates.map((detail) => detail.gender)).size > 1;
  const methods = candidates.map((detail) => {
    // 마휘핑은 모습마다 사탕공예와 시간대가 달라 하나로 고를 수 없다
    const isSpin = detail.trigger?.name === 'spin';
    return {
      item: isSpin ? null : (detail.item ?? detail.held_item),
      labels: getEvolutionLabels({
        ...detail,
        gender: isBothGenders ? null : detail.gender,
        time_of_day: isSpin ? '' : detail.time_of_day,
      }),
    };
  });
  return [...new Map(methods.map((method) => [JSON.stringify(method), method])).values()].filter(
    ({ item, labels }) => item || labels.length > 0,
  );
};
