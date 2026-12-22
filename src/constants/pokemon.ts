export const TOTAL_POKEMON = 1025;

// 화면에 보이는 순서. 게임 상성표에서 흔히 쓰는 순서를 따른다
export const POKEMON_TYPE_LIST = [
  'normal',
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const;

export type PokemonTypeName = (typeof POKEMON_TYPE_LIST)[number];

export const POKEMON_TYPE_LABELS_KO: Record<string, string> = {
  normal: '노말',
  fighting: '격투',
  flying: '비행',
  poison: '독',
  ground: '땅',
  rock: '바위',
  bug: '벌레',
  ghost: '고스트',
  steel: '강철',
  fire: '불꽃',
  water: '물',
  grass: '풀',
  electric: '전기',
  psychic: '에스퍼',
  ice: '얼음',
  dragon: '드래곤',
  dark: '악',
  fairy: '페어리',
  unknown: '???',
  shadow: '다크',
};

interface PokemonTypeColor {
  lightness: number;
  chroma: number;
  hue: number;
}

// 속성 고유색을 oklch로 나눈 값. 카드 배경은 여기서 색상과 채도만 가져다 옅게 쓴다
export const POKEMON_TYPE_COLORS: Record<PokemonTypeName, PokemonTypeColor> = {
  normal: { lightness: 0.667, chroma: 0.001, hue: 286 }, // #949495
  fighting: { lightness: 0.743, chroma: 0.133, hue: 71 }, // #E09C40
  flying: { lightness: 0.805, chroma: 0.062, hue: 251 }, // #A2C3E7
  poison: { lightness: 0.502, chroma: 0.115, hue: 305 }, // #735198
  ground: { lightness: 0.594, chroma: 0.083, hue: 74 }, // #9C7743
  rock: { lightness: 0.777, chroma: 0.064, hue: 101 }, // #BFB889
  bug: { lightness: 0.691, chroma: 0.117, hue: 111 }, // #9FA244
  ghost: { lightness: 0.452, chroma: 0.074, hue: 319 }, // #684870
  steel: { lightness: 0.703, chroma: 0.079, hue: 230 }, // #69A9C7
  fire: { lightness: 0.669, chroma: 0.162, hue: 41 }, // #e56c3e
  water: { lightness: 0.609, chroma: 0.113, hue: 254 }, // #5185C5
  grass: { lightness: 0.668, chroma: 0.151, hue: 137 }, // #66A945
  electric: { lightness: 0.884, chroma: 0.153, hue: 97 }, // #F6D851
  psychic: { lightness: 0.667, chroma: 0.143, hue: 13 }, // #DD6B7B
  ice: { lightness: 0.789, chroma: 0.1, hue: 225 }, // #6DC8EB
  dragon: { lightness: 0.504, chroma: 0.12, hue: 276 }, // #535CA8
  dark: { lightness: 0.408, chroma: 0.004, hue: 39 }, // #4C4948
  fairy: { lightness: 0.813, chroma: 0.061, hue: 331 }, // #DAB4D4
};

export type GenerationSection = {
  id:
    | 'generation-i'
    | 'generation-ii'
    | 'generation-iii'
    | 'generation-iv'
    | 'generation-v'
    | 'generation-vi'
    | 'generation-vii';
  label: {
    en: string;
    ko: string;
  };
  items: Array<{
    id: string;
    title: {
      en: string;
      ko: string;
    };
  }>;
};

export const POKEMON_GENERATION_SECTIONS: GenerationSection[] = [
  {
    id: 'generation-i',
    label: { en: 'Generation I', ko: '1 세대' },
    items: [
      {
        id: 'red-blue',
        title: { en: 'Red & Blue', ko: '레드·블루' },
      },
      {
        id: 'yellow',
        title: { en: 'Yellow', ko: '옐로' },
      },
    ],
  },
  {
    id: 'generation-ii',
    label: { en: 'Generation II', ko: '2 세대' },
    items: [
      {
        id: 'crystal',
        title: { en: 'Crystal', ko: '크리스탈' },
      },
      {
        id: 'gold',
        title: { en: 'Gold·Silver', ko: '골드·실버' },
      },
      {
        id: 'silver',
        title: { en: 'Silver', ko: '실버' },
      },
    ],
  },
  {
    id: 'generation-iii',
    label: { en: 'Generation III', ko: '3 세대' },
    items: [
      {
        id: 'emerald',
        title: { en: 'Emerald', ko: '에메랄드' },
      },
      {
        id: 'firered-leafgreen',
        title: {
          en: 'FireRed and LeafGreen',
          ko: '파이어레드·리프그린',
        },
      },
      {
        id: 'ruby-sapphire',
        title: { en: 'Ruby and Sapphire', ko: '루비·사파이어' },
      },
    ],
  },
  {
    id: 'generation-iv',
    label: { en: 'Generation IV', ko: '4 세대' },
    items: [
      {
        id: 'diamond-pearl',
        title: {
          en: 'Diamond·Pearl',
          ko: '디아루가·펄기아',
        },
      },
      {
        id: 'heartgold-soulsilver',
        title: {
          en: 'HeartGold·SoulSilver',
          ko: '하트골드·소울실버',
        },
      },
      {
        id: 'platinum',
        title: { en: 'Platinum', ko: '기라티나' },
      },
    ],
  },
  {
    id: 'generation-v',
    label: { en: 'Generation V', ko: '5 세대' },
    items: [
      {
        id: 'black-white',
        title: { en: 'Black·White', ko: '블랙·화이트' },
      },
    ],
  },
  {
    id: 'generation-vi',
    label: { en: 'Generation VI', ko: '6 세대' },
    items: [
      {
        id: 'omega-ruby-alpha-sapphire',
        title: {
          en: 'Omega Ruby·Alpha Sapphire',
          ko: '오메가루비·알파사파이어',
        },
      },
      {
        id: 'x-y',
        title: { en: 'X·Y', ko: 'X·Y' },
      },
    ],
  },
  {
    id: 'generation-vii',
    label: { en: 'Generation VII', ko: '7 세대' },
    items: [
      {
        id: 'ultra-sun-ultra-moon',
        title: { en: 'Ultra Sun·Ultra Moon', ko: '울트라썬·울트라문' },
      },
    ],
  },
];
