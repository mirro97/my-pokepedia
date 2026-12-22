export interface PokemonBasic {
  name: string;
  url: string;
}

export interface PokemonAll {
  count: number;
  next: string;
  previous: string | null;
  results: PokemonBasic[];
}

export interface PokemonAbilities {
  ability: PokemonBasic;
  is_hidden: boolean;
  slot: number;
}

export interface PokemonGameIndices {
  game_index: string;
  version: PokemonBasic;
}

export interface PokemonVersion {
  rarity: number;
  version: PokemonBasic;
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonName {
  language: {
    name: string;
    url: string;
  };
  name: string;
}

export interface PokemonGenera {
  genus: string;
  language: {
    name: string;
    url: string;
  };
}

export interface PokemonFlavorTextEntry {
  flavor_text: string;
  language: PokemonBasic;
  version: PokemonBasic;
}

export interface PokemonTypeResponse {
  id: number;
  name: string;
  names: { language: PokemonBasic; name: string }[];
  pokemon: { pokemon: PokemonBasic; slot: number }[];
}

export interface PokemonImgType {
  [key: string]: string;
  back_default: string;
  back_female: string;
  back_shiny: string;
  back_shiny_female: string;
  front_default: string;
  front_female: string;
  front_shiny: string;
  front_shiny_female: string;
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
  base_experience: number;
  forms: PokemonBasic[];
  game_indices: PokemonGameIndices[];
  height: number;
  held_items: {
    items: PokemonBasic;
    version_details: PokemonVersion;
  };
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: [];
  name: string;
  order: number;
  past_types: [];
  species: PokemonBasic;
  sprites: PokemonImgType & {
    other?: {
      'official-artwork'?: { front_default?: string };
    };
    versions: PokemonVersionsGeneration;
  };
  stats: {
    base_stat: number;
    effort: number;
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
  order: number;
  gender_rate: number;
  capture_rate: number;
  base_happiness: number;
  is_baby: boolean;
  is_legendary: boolean;
  is_mythical: boolean;
  hatch_counter: number;
  has_gender_differences: boolean;
  forms_switchable: boolean;
  growth_rate: PokemonBasic;
  pokedex_numbers: [];
  egg_groups: PokemonBasic[];
  color: PokemonBasic;
  shape: PokemonBasic;
  evolves_from_species: PokemonBasic;
  evolution_chain: {
    url: string;
  };
  habitat: null;
  generation: PokemonBasic;
  names: PokemonName[];
  flavor_text_entries: PokemonFlavorTextEntry[];
  form_descriptions: [];
  genera: PokemonGenera[];
  varieties: [];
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
  min_beauty: number | null;
  min_affection: number | null;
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
  min_move_count: number | null;
  min_steps: number | null;
  min_damage_taken: number | null;
  needs_multiplayer: boolean;
}

export interface EvolutionChainLink {
  is_baby: boolean;
  species: PokemonBasic;
  evolution_details: EvolutionDetail[];
  evolves_to: EvolutionChainLink[];
}

export interface EvolutionChain {
  id: number;
  baby_trigger_item: PokemonBasic | null;
  chain: EvolutionChainLink;
}

// 아이템·기술·포켓몬 종처럼 언어별 이름이 있는 응답
export interface NamedResource {
  name: string;
  names: PokemonName[];
}

export interface PokemonItem extends NamedResource {
  sprites: { default: string | null };
}

export interface PokemonAbility extends NamedResource {
  flavor_text_entries: PokemonFlavorTextEntry[];
}
