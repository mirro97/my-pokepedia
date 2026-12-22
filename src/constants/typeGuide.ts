import type { PokemonTypeName } from '@/constants/pokemon';
import type { Locale } from '@/lib/i18n/config';

type LocalizedText = Record<Locale, string>;

interface TypeGuide {
  role: 'attack' | 'defense' | 'balance';
  summary: LocalizedText;
  // 상성표에 없는 최신 시리즈 기준 특징
  traits: LocalizedText[];
}

const SANDSTORM_IMMUNE: LocalizedText = {
  ko: '모래바람이 불어도 피해를 받지 않아요.',
  en: 'Takes no damage from sandstorms.',
};
const POISON_IMMUNE: LocalizedText = {
  ko: '기본적으로 독 상태에 걸리지 않아요.',
  en: 'Normally cannot be poisoned.',
};

export const TYPE_GUIDES: Record<PokemonTypeName, TypeGuide> = {
  normal: {
    role: 'balance',
    summary: {
      ko: '약점이 격투 하나뿐인 무난한 속성이에요. 대신 2배로 공격할 수 있는 상대가 없어요.',
      en: 'A safe pick with only one weakness, Fighting, but nothing it hits for double damage.',
    },
    traits: [],
  },
  fighting: {
    role: 'attack',
    summary: {
      ko: '다섯 속성에 2배 피해를 주는 공격적인 속성이에요. 단단한 강철과 바위도 뚫어요.',
      en: 'An aggressive type that hits five types for double damage, even sturdy Steel and Rock.',
    },
    traits: [],
  },
  flying: {
    role: 'balance',
    summary: {
      ko: '땅 공격을 완전히 피하는 속성이에요. 땅에 약한 동료를 대신해 나서기 좋아요.',
      en: 'Completely avoids Ground attacks, so it can step in for teammates weak to them.',
    },
    traits: [
      {
        ko: '바닥에 깔리는 압정뿌리기와 독압정의 영향을 받지 않아요.',
        en: 'Unaffected by Spikes and Toxic Spikes on the ground.',
      },
    ],
  },
  poison: {
    role: 'defense',
    summary: {
      ko: '다섯 속성의 공격을 절반만 받아요. 페어리를 상대할 때 특히 든든해요.',
      en: 'Takes half damage from five types and is especially reliable against Fairy.',
    },
    traits: [
      POISON_IMMUNE,
      {
        ko: '독 속성이 쓰는 맹독은 빗나가지 않아요.',
        en: 'Toxic never misses when used by a Poison type.',
      },
    ],
  },
  ground: {
    role: 'attack',
    summary: {
      ko: '다섯 속성에 2배 피해를 주고, 전기 공격은 아예 통하지 않아요.',
      en: 'Hits five types for double damage and is completely immune to Electric attacks.',
    },
    traits: [SANDSTORM_IMMUNE],
  },
  rock: {
    role: 'attack',
    summary: {
      ko: '네 속성에 2배 피해를 줘요. 대신 약점이 다섯 개라 상대를 골라 나서야 해요.',
      en: 'Hits four types for double damage, but its five weaknesses mean picking fights carefully.',
    },
    traits: [
      SANDSTORM_IMMUNE,
      {
        ko: '모래바람이 불면 특수방어가 50% 올라요.',
        en: 'Special Defense rises by 50% in a sandstorm.',
      },
    ],
  },
  bug: {
    role: 'balance',
    summary: {
      ko: '에스퍼와 악에 강한 속성이에요. 다만 공격이 절반만 통하는 속성이 일곱 가지나 돼요.',
      en: 'Strong against Psychic and Dark, but many types resist its attacks.',
    },
    traits: [],
  },
  ghost: {
    role: 'attack',
    summary: {
      ko: '노말과 격투 공격이 통하지 않아요. 공격을 버티는 상대도 적어 공격하기 편해요.',
      en: 'Immune to Normal and Fighting, and few types can resist its attacks.',
    },
    traits: [
      {
        ko: '상대가 도망이나 교체를 막아도 빠져나올 수 있어요.',
        en: 'Can escape or switch out even when the opponent tries to trap it.',
      },
    ],
  },
  steel: {
    role: 'defense',
    summary: {
      ko: '가장 많은 속성의 공격을 버티는 속성이에요. 팀의 방패 역할에 잘 어울려요.',
      en: 'Withstands attacks from more types than any other, making it a natural shield.',
    },
    traits: [POISON_IMMUNE, SANDSTORM_IMMUNE],
  },
  fire: {
    role: 'attack',
    summary: {
      ko: '강철을 포함한 네 속성에 2배 피해를 줘요. 버틸 수 있는 공격도 여섯 가지예요.',
      en: 'Hits four types, including Steel, for double damage and resists six.',
    },
    traits: [{ ko: '화상을 입지 않아요.', en: 'Cannot be burned.' }],
  },
  water: {
    role: 'balance',
    summary: {
      ko: '약점이 풀과 전기 두 개뿐이에요. 공격과 수비 모두 안정적이에요.',
      en: 'Only two weaknesses, Grass and Electric. Steady on both offense and defense.',
    },
    traits: [],
  },
  grass: {
    role: 'balance',
    summary: {
      ko: '물·땅·전기 공격을 잘 버텨요. 대신 약점이 다섯 개라 동료의 도움이 필요해요.',
      en: 'Handles Water, Ground and Electric well, but five weaknesses mean it needs support.',
    },
    traits: [
      {
        ko: '수면가루 같은 가루 기술과 씨뿌리기가 통하지 않아요.',
        en: 'Immune to powder moves such as Sleep Powder, and to Leech Seed.',
      },
    ],
  },
  electric: {
    role: 'attack',
    summary: {
      ko: '약점이 땅 하나뿐이에요. 물과 비행을 상대할 때 믿음직해요.',
      en: 'Its only weakness is Ground, and it is dependable against Water and Flying.',
    },
    traits: [{ ko: '마비되지 않아요.', en: 'Cannot be paralyzed.' }],
  },
  psychic: {
    role: 'attack',
    summary: {
      ko: '격투와 독에 강해요. 악에게는 공격이 전혀 통하지 않으니 조심해야 해요.',
      en: 'Strong against Fighting and Poison, but its attacks do nothing to Dark types.',
    },
    traits: [],
  },
  ice: {
    role: 'attack',
    summary: {
      ko: '드래곤을 포함한 네 속성에 2배 피해를 줘요. 버티는 공격은 얼음뿐이라 수비는 약해요.',
      en: 'Hits four types, including Dragon, for double damage, but only resists Ice itself.',
    },
    traits: [{ ko: '얼음 상태에 걸리지 않아요.', en: 'Cannot be frozen.' }],
  },
  dragon: {
    role: 'balance',
    summary: {
      ko: '불꽃·물·풀·전기 공격을 모두 절반만 받아요. 페어리에게는 공격이 통하지 않아요.',
      en: 'Resists Fire, Water, Grass and Electric, but its attacks do nothing to Fairy types.',
    },
    traits: [],
  },
  dark: {
    role: 'balance',
    summary: {
      ko: '에스퍼 공격이 통하지 않아요. 에스퍼와 고스트를 상대하기 좋아요.',
      en: 'Immune to Psychic attacks and a good answer to Psychic and Ghost types.',
    },
    traits: [],
  },
  fairy: {
    role: 'balance',
    summary: {
      ko: '드래곤 공격이 통하지 않아요. 약점도 독과 강철 두 개뿐이에요.',
      en: 'Immune to Dragon attacks, with only two weaknesses: Poison and Steel.',
    },
    traits: [],
  },
};

// 속성을 대표해 보여줄 포켓몬. 5세대 움직이는 도트가 있는 포켓몬으로 고른다
export const TYPE_MASCOT_IDS: Record<PokemonTypeName, number> = {
  normal: 143,
  fighting: 448,
  flying: 18,
  poison: 109,
  ground: 104,
  rock: 185,
  bug: 127,
  ghost: 94,
  steel: 208,
  fire: 4,
  water: 7,
  grass: 152,
  electric: 25,
  psychic: 150,
  ice: 471,
  dragon: 147,
  dark: 197,
  fairy: 700,
};
