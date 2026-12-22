// 자동 생성됨 — npm run generate-data
// 출처: PokeAPI acf7a9d

export type NatureStat = 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed';

export interface PokemonNature {
  id: string;
  name: { ko: string; en: string };
  // 능력치 변화가 없는 성격은 null
  increased: NatureStat | null;
  decreased: NatureStat | null;
}

export const POKEMON_NATURES: PokemonNature[] = [
  { id: 'hardy', name: { ko: '노력', en: 'Hardy' }, increased: null, decreased: null },
  { id: 'bold', name: { ko: '대담', en: 'Bold' }, increased: 'defense', decreased: 'attack' },
  {
    id: 'modest',
    name: { ko: '조심', en: 'Modest' },
    increased: 'special-attack',
    decreased: 'attack',
  },
  {
    id: 'calm',
    name: { ko: '차분', en: 'Calm' },
    increased: 'special-defense',
    decreased: 'attack',
  },
  { id: 'timid', name: { ko: '겁쟁이', en: 'Timid' }, increased: 'speed', decreased: 'attack' },
  { id: 'lonely', name: { ko: '외로움', en: 'Lonely' }, increased: 'attack', decreased: 'defense' },
  { id: 'docile', name: { ko: '온순', en: 'Docile' }, increased: null, decreased: null },
  {
    id: 'mild',
    name: { ko: '의젓', en: 'Mild' },
    increased: 'special-attack',
    decreased: 'defense',
  },
  {
    id: 'gentle',
    name: { ko: '얌전', en: 'Gentle' },
    increased: 'special-defense',
    decreased: 'defense',
  },
  { id: 'hasty', name: { ko: '성급', en: 'Hasty' }, increased: 'speed', decreased: 'defense' },
  {
    id: 'adamant',
    name: { ko: '고집', en: 'Adamant' },
    increased: 'attack',
    decreased: 'special-attack',
  },
  {
    id: 'impish',
    name: { ko: '장난꾸러기', en: 'Impish' },
    increased: 'defense',
    decreased: 'special-attack',
  },
  { id: 'bashful', name: { ko: '수줍음', en: 'Bashful' }, increased: null, decreased: null },
  {
    id: 'careful',
    name: { ko: '신중', en: 'Careful' },
    increased: 'special-defense',
    decreased: 'special-attack',
  },
  {
    id: 'rash',
    name: { ko: '덜렁', en: 'Rash' },
    increased: 'special-attack',
    decreased: 'special-defense',
  },
  {
    id: 'jolly',
    name: { ko: '명랑', en: 'Jolly' },
    increased: 'speed',
    decreased: 'special-attack',
  },
  {
    id: 'naughty',
    name: { ko: '개구쟁이', en: 'Naughty' },
    increased: 'attack',
    decreased: 'special-defense',
  },
  {
    id: 'lax',
    name: { ko: '촐랑', en: 'Lax' },
    increased: 'defense',
    decreased: 'special-defense',
  },
  { id: 'quirky', name: { ko: '변덕', en: 'Quirky' }, increased: null, decreased: null },
  {
    id: 'naive',
    name: { ko: '천진난만', en: 'Naive' },
    increased: 'speed',
    decreased: 'special-defense',
  },
  { id: 'brave', name: { ko: '용감', en: 'Brave' }, increased: 'attack', decreased: 'speed' },
  {
    id: 'relaxed',
    name: { ko: '무사태평', en: 'Relaxed' },
    increased: 'defense',
    decreased: 'speed',
  },
  {
    id: 'quiet',
    name: { ko: '냉정', en: 'Quiet' },
    increased: 'special-attack',
    decreased: 'speed',
  },
  {
    id: 'sassy',
    name: { ko: '건방', en: 'Sassy' },
    increased: 'special-defense',
    decreased: 'speed',
  },
  { id: 'serious', name: { ko: '성실', en: 'Serious' }, increased: null, decreased: null },
];
