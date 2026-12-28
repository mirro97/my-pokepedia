import type { PokemonTypeName } from '@/constants/pokemon';

export interface PokemonBasic {
  name: string;
  url: string;
}

export interface PokemonAll {
  next: string | null;
  results: PokemonBasic[];
}

export interface PokemonAbilities {
  ability: PokemonBasic;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonType {
  type: {
    name: string;
  };
}

export interface PokemonName {
  language: {
    name: string;
  };
  name: string;
}

interface PokemonGenera {
  genus: string;
  language: {
    name: string;
  };
}

interface PokemonFlavorTextEntry {
  flavor_text: string;
  language: PokemonBasic;
}

export interface PokemonTypeResponse {
  pokemon: { pokemon: PokemonBasic }[];
}

interface PokemonImgType {
  [key: string]: string;
  back_default: string;
  front_default: string;
  front_female: string;
  front_shiny: string;
}

export interface PokemonVersionsGeneration {
  'generation-i': { 'red-blue': PokemonImgType; yellow: PokemonImgType };
  'generation-ii': {
    crystal: PokemonImgType;
    gold: PokemonImgType;
    silver: PokemonImgType;
  };
  'generation-iii': {
    emerald: PokemonImgType;
    'firered-leafgreen': PokemonImgType;
    'ruby-sapphire': PokemonImgType;
  };
  'generation-iv': {
    'diamond-pearl': PokemonImgType;
    'heartgold-soulsilver': PokemonImgType;
    platinum: PokemonImgType;
  };
  'generation-v': {
    'black-white': { animated: PokemonImgType; front_default: string };
    icons: { front_default: string | null };
  };
  'generation-vi': {
    'omega-ruby-alpha-sapphire': PokemonImgType;
    'x-y': PokemonImgType;
  };
  'generation-vii': { 'ultra-sun-ultra-moon': PokemonImgType };
}

export interface PokemonDetailType {
  abilities: PokemonAbilities[];
  forms: PokemonBasic[];
  height: number;
  id: number;
  is_default: boolean;
  name: string;
  species: PokemonBasic;
  sprites: PokemonImgType & {
    other?: {
      'official-artwork'?: { front_default?: string };
    };
    versions: PokemonVersionsGeneration;
  };
  stats: {
    base_stat: number;
    stat: PokemonBasic;
  }[];
  types: PokemonType[];
  weight: number;
}

export interface PokemonForm {
  form_names: PokemonName[];
  names: PokemonName[];
}

export interface PokemonSpecies {
  id: number;
  name: string;
  evolution_chain: {
    url: string;
  };
  names: PokemonName[];
  flavor_text_entries: PokemonFlavorTextEntry[];
  genera: PokemonGenera[];
}

export interface EvolutionDetail {
  item: PokemonBasic | null;
  trigger: PokemonBasic;
  gender: number | null;
  held_item: PokemonBasic | null;
  known_move: PokemonBasic | null;
  known_move_type: PokemonBasic | null;
  location: PokemonBasic | null;
  min_level: number | null;
  min_happiness: number | null;
  needs_overworld_rain: boolean;
  party_species: PokemonBasic | null;
  party_type: PokemonBasic | null;
  relative_physical_stats: number | null;
  time_of_day: string;
  trade_species: PokemonBasic | null;
  turn_upside_down: boolean;
  is_default: boolean;
  evolved_pokemon_form: PokemonBasic | null;
  used_move: PokemonBasic | null;
  min_steps: number | null;
  min_damage_taken: number | null;
  needs_multiplayer: boolean;
}

export interface EvolutionChainLink {
  species: PokemonBasic;
  evolution_details: EvolutionDetail[];
  evolves_to: EvolutionChainLink[];
}

export interface EvolutionChain {
  chain: EvolutionChainLink;
}

// 아이템·기술·포켓몬 종처럼 언어별 이름이 있는 응답
export interface NamedResource {
  names: PokemonName[];
}

export interface PokemonItem extends NamedResource {
  sprites: { default: string | null };
}

export interface PokemonAbility extends NamedResource {
  flavor_text_entries: PokemonFlavorTextEntry[];
}

export interface LocalizedText {
  ko: string | null;
  en: string | null;
}

// public/data/pokemon.json 한 줄
export interface PokedexPokemon {
  id: string;
  pokemonId: number;
  speciesId: number;
  name: LocalizedText;
  isBase: boolean;
  isBattleOnly: boolean;
  form: LocalizedText;
  types: PokemonTypeName[];
  stats: number[];
  abilities: { id: string; isHidden: boolean }[];
}

// public/data/abilities.json 한 줄
export interface PokedexAbility {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
}
