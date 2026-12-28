import { POKEMON_NAMES } from '@/constants/pokemonNames';
import type { PokemonBasic } from '@/lib/types';
import { extractIdFromUrl } from '@/lib/utils';

// 미리 만든 이름표에서 찾는다. 이름표를 만든 뒤에 새로 나온 포켓몬은 API의 영어 이름을 쓴다
export const getSpeciesName = ({ name, url }: PokemonBasic, language: string): string =>
  POKEMON_NAMES[language]?.[Number(extractIdFromUrl(url))] ?? name;
