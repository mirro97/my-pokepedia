import type { PokemonTypeName } from '@/constants/pokemon';

// 공격 속성에 따라 받는 피해를 바꾸는 특성. PokeAPI에는 계산용 값이 없어 효과 설명을 보고 옮겼다
// 접촉·물리·소리 같은 기술 종류나 남은 HP에 따라 달라지는 효과는 뺐다
export const ABILITY_TYPE_MULTIPLIERS: Record<string, Partial<Record<PokemonTypeName, number>>> = {
  levitate: { ground: 0 },
  'earth-eater': { ground: 0 },
  'volt-absorb': { electric: 0 },
  'lightning-rod': { electric: 0 },
  'motor-drive': { electric: 0 },
  'water-absorb': { water: 0 },
  'storm-drain': { water: 0 },
  'dry-skin': { water: 0, fire: 1.25 },
  'flash-fire': { fire: 0 },
  'well-baked-body': { fire: 0 },
  'sap-sipper': { grass: 0 },
  'thick-fat': { fire: 0.5, ice: 0.5 },
  heatproof: { fire: 0.5 },
  'water-bubble': { fire: 0.5 },
  'purifying-salt': { ghost: 0.5 },
  fluffy: { fire: 2 },
};

// 약점 공격의 피해만 줄이는 특성
export const WEAKNESS_REDUCING_ABILITIES = ['filter', 'solid-rock', 'prism-armor'];
export const WEAKNESS_REDUCING_MULTIPLIER = 0.75;

// 약점이 아닌 공격은 모두 막는 특성
export const WEAKNESS_ONLY_ABILITY = 'wonder-guard';
