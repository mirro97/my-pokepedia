import type { CSSProperties } from 'react';
import { POKEMON_TYPE_COLORS } from '@/constants/pokemon';
import { ApiError } from '@/lib/api';
import { getTypeLabel, isPokemonTypeName } from '@/lib/typeChart';
import type { PokemonDetailType, PokemonForm, PokemonName, PokemonSpecies } from '@/lib/types';

// PokeAPI URL에서 포켓몬 ID 추출
export const extractIdFromUrl = (url: string): string => {
  return url.split('/').filter(Boolean).pop() ?? '';
};

export type SpritePose = 'front_default' | 'back_default' | 'front_shiny' | 'front_female';

// 5세대 움직이는 도트 URL 반환, 없으면 정지 도트
export const getAnimatedSpriteUrl = (
  pokemon: PokemonDetailType,
  pose: SpritePose = 'front_default',
): string | undefined =>
  pokemon.sprites.versions?.['generation-v']?.['black-white']?.animated?.[pose] ||
  pokemon.sprites[pose] ||
  undefined;

// 도감 번호를 네 자리로 맞춤 (6 → 0006)
export const formatPokemonNumber = (id: number | string): string => String(id).padStart(4, '0');

// 문자열이 숫자로만 이루어져 있는지 확인
export const isNumericOnly = (value: string): boolean => /^\d+$/.test(value);

// 에러 객체에서 HTTP 상태 코드 추출
export const getErrorStatus = (error: unknown): number | undefined =>
  error instanceof ApiError ? error.status : undefined;

export const findLocalizedName = (names: PokemonName[] | undefined, language: string) =>
  names?.find((entry) => entry.language.name === language)?.name;

// 파트너 피카츄처럼 form_names가 비어 있고 names에만 이름이 있는 모습도 있다
const findFormName = (form: PokemonForm, language: string) =>
  findLocalizedName(form.form_names, language) || findLocalizedName(form.names, language);

// PokeAPI에 한국어 이름이 없는 모습
const MISSING_KO_FORM_NAMES: Record<string, string> = {
  'Hisuian Form': '히스이의 모습',
  'Paldean Form': '팔데아의 모습',
  'Gigantamax Form': '거다이맥스의 모습',
  'Origin Forme': '오리진폼',
  'Therian Forme': '영물폼',
  Female: '암컷의 모습',
  'Partner Pikachu': '파트너 피카츄',
  'Partner Eevee': '파트너 이브이',
  'Paldean Form (Combat Breed)': '팔데아의 모습, 컴뱃종',
  'Paldean Form (Blaze Breed)': '팔데아의 모습, 블레이즈종',
  'Paldean Form (Aqua Breed)': '팔데아의 모습, 워터종',
  'White-Striped Form': '백색근의 모습',
  'Battle Bond Greninja': '유대변화',
  'Own Tempo Rockruff': '마이페이스',
  'Yellow Plumage': '옐로 페더',
  'Roaming Form': '도보폼',
};

const getMissingKoFormName = (name: string, enFormName: string): string => {
  const mega = enFormName.match(/^Mega .+?( [XYZ])?$/);
  if (mega) return `메가${name}${mega[1]?.trim() ?? ''}`;
  // 아르세우스의 Fire Type 같은 모습
  const type = enFormName.match(/^(\w+) Type$/)?.[1].toLowerCase();
  if (type) return `${getTypeLabel(type, 'ko')} 타입`;
  return MISSING_KO_FORM_NAMES[enFormName] ?? enFormName;
};

// 워시로토무처럼 모습 이름에 포켓몬 이름이 들어 있으면 모습 이름만 쓴다
export const getFormDisplayName = (
  name: string,
  form: { ko?: string | null; en?: string | null },
  language: string,
): string => {
  const koName = form.ko || (form.en && getMissingKoFormName(name, form.en));
  const formName = language === 'ko' ? koName : form.en;
  if (!formName) return name;
  return formName.includes(name) ? formName : `${name} (${formName})`;
};

// 기본이 아닌 모습이면 종 이름에 모습 이름을 더한다
export const getPokemonDisplayName = (
  speciesName: string,
  language: string,
  form?: PokemonForm,
): string =>
  form
    ? getFormDisplayName(
        speciesName,
        { ko: findFormName(form, 'ko'), en: findFormName(form, 'en') },
        language,
      )
    : speciesName;

// 포켓몬/종 데이터에서 현재 언어에 맞는 이름, 설명, 이미지를 추출
export const getLocalizedPokemonInfo = (
  pokemon: PokemonDetailType,
  species: PokemonSpecies,
  language: string,
  form?: PokemonForm,
) => {
  const speciesName = findLocalizedName(species.names, language) || pokemon.name;
  const name = getPokemonDisplayName(speciesName, language, form);
  const description =
    species.flavor_text_entries
      ?.find((f) => f.language.name === language)
      ?.flavor_text?.replace(/\n/g, ' ') || '';
  const image =
    pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default;
  return { name, description, image };
};

export const getTypeIconUrl = (type: string): string => `/images/pokemon-type-images/${type}.svg`;

// text-type 클래스와 카드 홀로그램이 읽는 속성 색
export const getTypeColorStyle = (type: string): CSSProperties | undefined => {
  if (!isPokemonTypeName(type)) return undefined;
  const { lightness, chroma, hue } = POKEMON_TYPE_COLORS[type];
  return {
    '--type-lightness': lightness,
    '--type-chroma': chroma,
    '--type-hue': hue,
  } as CSSProperties;
};

export const getSpriteUrl = (pokemonId: number | string): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

export const getAnimatedSpriteUrlById = (pokemonId: number): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;
