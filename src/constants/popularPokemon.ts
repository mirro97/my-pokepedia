// 자동 생성됨 — npm run generate-data
// 출처: PokeAPI acf7a9d, Smogon 2026-11

import type { PokemonTypeName } from '@/constants/pokemon';
import type { TypeEraId } from '@/constants/typeChart';

interface PopularPokemon {
  pokemonId: number;
  speciesId: number;
  name: { ko: string; en: string };
  // 이 포켓몬을 넣은 팀의 비율(%)
  usage: number;
}

export const POPULAR_POKEMON_SOURCE = {
  url: 'https://www.smogon.com/stats/2026-11/',
  month: '2026-11',
};

// Smogon 싱글 배틀(OU) 사용률 순. 당시 속성으로 분류했다
export const POPULAR_POKEMON: Record<
  TypeEraId,
  Partial<Record<PokemonTypeName, PopularPokemon[]>>
> = {
  gen1: {
    normal: [
      { pokemonId: 128, speciesId: 128, name: { ko: '켄타로스', en: 'Tauros' }, usage: 82 },
      { pokemonId: 143, speciesId: 143, name: { ko: '잠만보', en: 'Snorlax' }, usage: 76 },
      { pokemonId: 113, speciesId: 113, name: { ko: '럭키', en: 'Chansey' }, usage: 68 },
      { pokemonId: 53, speciesId: 53, name: { ko: '페르시온', en: 'Persian' }, usage: 4 },
      { pokemonId: 137, speciesId: 137, name: { ko: '폴리곤', en: 'Porygon' }, usage: 2 },
    ],
    fighting: [
      { pokemonId: 62, speciesId: 62, name: { ko: '강챙이', en: 'Poliwrath' }, usage: 2 },
      { pokemonId: 68, speciesId: 68, name: { ko: '괴력몬', en: 'Machamp' }, usage: 1 },
    ],
    flying: [
      { pokemonId: 145, speciesId: 145, name: { ko: '썬더', en: 'Zapdos' }, usage: 22 },
      { pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 5 },
      { pokemonId: 6, speciesId: 6, name: { ko: '리자몽', en: 'Charizard' }, usage: 4 },
      { pokemonId: 130, speciesId: 130, name: { ko: '갸라도스', en: 'Gyarados' }, usage: 2 },
      { pokemonId: 144, speciesId: 144, name: { ko: '프리져', en: 'Articuno' }, usage: 2 },
    ],
    poison: [
      { pokemonId: 94, speciesId: 94, name: { ko: '팬텀', en: 'Gengar' }, usage: 28 },
      { pokemonId: 71, speciesId: 71, name: { ko: '우츠보트', en: 'Victreebel' }, usage: 4 },
      { pokemonId: 3, speciesId: 3, name: { ko: '이상해꽃', en: 'Venusaur' }, usage: 2 },
    ],
    ground: [
      { pokemonId: 112, speciesId: 112, name: { ko: '코뿌리', en: 'Rhydon' }, usage: 25 },
      { pokemonId: 76, speciesId: 76, name: { ko: '딱구리', en: 'Golem' }, usage: 9 },
      { pokemonId: 28, speciesId: 28, name: { ko: '고지', en: 'Sandslash' }, usage: 2 },
      { pokemonId: 51, speciesId: 51, name: { ko: '닥트리오', en: 'Dugtrio' }, usage: 1 },
    ],
    rock: [
      { pokemonId: 112, speciesId: 112, name: { ko: '코뿌리', en: 'Rhydon' }, usage: 25 },
      { pokemonId: 76, speciesId: 76, name: { ko: '딱구리', en: 'Golem' }, usage: 9 },
    ],
    bug: [],
    ghost: [{ pokemonId: 94, speciesId: 94, name: { ko: '팬텀', en: 'Gengar' }, usage: 28 }],
    fire: [
      { pokemonId: 6, speciesId: 6, name: { ko: '리자몽', en: 'Charizard' }, usage: 4 },
      { pokemonId: 38, speciesId: 38, name: { ko: '나인테일', en: 'Ninetales' }, usage: 1 },
      { pokemonId: 59, speciesId: 59, name: { ko: '윈디', en: 'Arcanine' }, usage: 1 },
      { pokemonId: 146, speciesId: 146, name: { ko: '파이어', en: 'Moltres' }, usage: 1 },
    ],
    water: [
      { pokemonId: 121, speciesId: 121, name: { ko: '아쿠스타', en: 'Starmie' }, usage: 50 },
      { pokemonId: 91, speciesId: 91, name: { ko: '파르셀', en: 'Cloyster' }, usage: 20 },
      { pokemonId: 80, speciesId: 80, name: { ko: '야도란', en: 'Slowbro' }, usage: 8 },
      { pokemonId: 131, speciesId: 131, name: { ko: '라프라스', en: 'Lapras' }, usage: 6 },
      { pokemonId: 9, speciesId: 9, name: { ko: '거북왕', en: 'Blastoise' }, usage: 2 },
    ],
    grass: [
      { pokemonId: 103, speciesId: 103, name: { ko: '나시', en: 'Exeggutor' }, usage: 66 },
      { pokemonId: 71, speciesId: 71, name: { ko: '우츠보트', en: 'Victreebel' }, usage: 4 },
      { pokemonId: 3, speciesId: 3, name: { ko: '이상해꽃', en: 'Venusaur' }, usage: 2 },
    ],
    electric: [
      { pokemonId: 145, speciesId: 145, name: { ko: '썬더', en: 'Zapdos' }, usage: 22 },
      { pokemonId: 135, speciesId: 135, name: { ko: '쥬피썬더', en: 'Jolteon' }, usage: 9 },
      { pokemonId: 26, speciesId: 26, name: { ko: '라이츄', en: 'Raichu' }, usage: 2 },
      { pokemonId: 101, speciesId: 101, name: { ko: '붐볼', en: 'Electrode' }, usage: 1 },
    ],
    psychic: [
      { pokemonId: 103, speciesId: 103, name: { ko: '나시', en: 'Exeggutor' }, usage: 66 },
      { pokemonId: 121, speciesId: 121, name: { ko: '아쿠스타', en: 'Starmie' }, usage: 50 },
      { pokemonId: 65, speciesId: 65, name: { ko: '후딘', en: 'Alakazam' }, usage: 37 },
      { pokemonId: 124, speciesId: 124, name: { ko: '루주라', en: 'Jynx' }, usage: 27 },
      { pokemonId: 80, speciesId: 80, name: { ko: '야도란', en: 'Slowbro' }, usage: 8 },
    ],
    ice: [
      { pokemonId: 124, speciesId: 124, name: { ko: '루주라', en: 'Jynx' }, usage: 27 },
      { pokemonId: 91, speciesId: 91, name: { ko: '파르셀', en: 'Cloyster' }, usage: 20 },
      { pokemonId: 131, speciesId: 131, name: { ko: '라프라스', en: 'Lapras' }, usage: 6 },
      { pokemonId: 144, speciesId: 144, name: { ko: '프리져', en: 'Articuno' }, usage: 2 },
    ],
    dragon: [{ pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 5 }],
  },
  gen2to5: {
    normal: [
      { pokemonId: 242, speciesId: 242, name: { ko: '해피너스', en: 'Blissey' }, usage: 5 },
      { pokemonId: 113, speciesId: 113, name: { ko: '럭키', en: 'Chansey' }, usage: 4 },
      { pokemonId: 36, speciesId: 36, name: { ko: '픽시', en: 'Clefable' }, usage: 3 },
      { pokemonId: 468, speciesId: 468, name: { ko: '토게키스', en: 'Togekiss' }, usage: 2 },
      { pokemonId: 233, speciesId: 233, name: { ko: '폴리곤2', en: 'Porygon2' }, usage: 1 },
    ],
    fighting: [
      { pokemonId: 647, speciesId: 647, name: { ko: '케르디오', en: 'Keldeo' }, usage: 14 },
      { pokemonId: 534, speciesId: 534, name: { ko: '노보청', en: 'Conkeldurr' }, usage: 8 },
      { pokemonId: 286, speciesId: 286, name: { ko: '버섯모', en: 'Breloom' }, usage: 7 },
      { pokemonId: 639, speciesId: 639, name: { ko: '테라키온', en: 'Terrakion' }, usage: 6 },
      { pokemonId: 448, speciesId: 448, name: { ko: '루카리오', en: 'Lucario' }, usage: 4 },
    ],
    flying: [
      {
        pokemonId: 10021,
        speciesId: 645,
        name: { ko: '랜드로스 (영물폼)', en: 'Landorus (Therian Forme)' },
        usage: 21,
      },
      { pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 17 },
      { pokemonId: 227, speciesId: 227, name: { ko: '무장조', en: 'Skarmory' }, usage: 12 },
      {
        pokemonId: 10020,
        speciesId: 642,
        name: { ko: '볼트로스 (영물폼)', en: 'Thundurus (Therian Forme)' },
        usage: 10,
      },
      { pokemonId: 472, speciesId: 472, name: { ko: '글라이온', en: 'Gliscor' }, usage: 9 },
    ],
    poison: [
      { pokemonId: 73, speciesId: 73, name: { ko: '독파리', en: 'Tentacruel' }, usage: 11 },
      { pokemonId: 94, speciesId: 94, name: { ko: '팬텀', en: 'Gengar' }, usage: 7 },
      { pokemonId: 591, speciesId: 591, name: { ko: '뽀록나', en: 'Amoonguss' }, usage: 4 },
      { pokemonId: 454, speciesId: 454, name: { ko: '독개굴', en: 'Toxicroak' }, usage: 3 },
      { pokemonId: 34, speciesId: 34, name: { ko: '니드킹', en: 'Nidoking' }, usage: 1 },
    ],
    ground: [
      { pokemonId: 445, speciesId: 445, name: { ko: '한카리아스', en: 'Garchomp' }, usage: 22 },
      {
        pokemonId: 10021,
        speciesId: 645,
        name: { ko: '랜드로스 (영물폼)', en: 'Landorus (Therian Forme)' },
        usage: 21,
      },
      { pokemonId: 530, speciesId: 530, name: { ko: '몰드류', en: 'Excadrill' }, usage: 17 },
      { pokemonId: 472, speciesId: 472, name: { ko: '글라이온', en: 'Gliscor' }, usage: 9 },
      { pokemonId: 473, speciesId: 473, name: { ko: '맘모꾸리', en: 'Mamoswine' }, usage: 5 },
    ],
    rock: [
      { pokemonId: 248, speciesId: 248, name: { ko: '마기라스', en: 'Tyranitar' }, usage: 25 },
      { pokemonId: 639, speciesId: 639, name: { ko: '테라키온', en: 'Terrakion' }, usage: 6 },
    ],
    bug: [
      { pokemonId: 212, speciesId: 212, name: { ko: '핫삼', en: 'Scizor' }, usage: 18 },
      { pokemonId: 637, speciesId: 637, name: { ko: '불카모스', en: 'Volcarona' }, usage: 13 },
      { pokemonId: 205, speciesId: 205, name: { ko: '쏘콘', en: 'Forretress' }, usage: 8 },
      { pokemonId: 292, speciesId: 292, name: { ko: '껍질몬', en: 'Shedinja' }, usage: 1 },
    ],
    ghost: [
      { pokemonId: 593, speciesId: 593, name: { ko: '탱탱겔', en: 'Jellicent' }, usage: 10 },
      { pokemonId: 94, speciesId: 94, name: { ko: '팬텀', en: 'Gengar' }, usage: 7 },
      { pokemonId: 609, speciesId: 609, name: { ko: '샹델라', en: 'Chandelure' }, usage: 3 },
      { pokemonId: 292, speciesId: 292, name: { ko: '껍질몬', en: 'Shedinja' }, usage: 1 },
    ],
    steel: [
      { pokemonId: 598, speciesId: 598, name: { ko: '너트령', en: 'Ferrothorn' }, usage: 27 },
      { pokemonId: 385, speciesId: 385, name: { ko: '지라치', en: 'Jirachi' }, usage: 19 },
      { pokemonId: 212, speciesId: 212, name: { ko: '핫삼', en: 'Scizor' }, usage: 18 },
      { pokemonId: 530, speciesId: 530, name: { ko: '몰드류', en: 'Excadrill' }, usage: 17 },
      { pokemonId: 227, speciesId: 227, name: { ko: '무장조', en: 'Skarmory' }, usage: 12 },
    ],
    fire: [
      { pokemonId: 637, speciesId: 637, name: { ko: '불카모스', en: 'Volcarona' }, usage: 13 },
      { pokemonId: 485, speciesId: 485, name: { ko: '히드런', en: 'Heatran' }, usage: 8 },
      { pokemonId: 38, speciesId: 38, name: { ko: '나인테일', en: 'Ninetales' }, usage: 4 },
      { pokemonId: 609, speciesId: 609, name: { ko: '샹델라', en: 'Chandelure' }, usage: 3 },
      { pokemonId: 555, speciesId: 555, name: { ko: '불비달마', en: 'Darmanitan' }, usage: 2 },
    ],
    water: [
      { pokemonId: 121, speciesId: 121, name: { ko: '아쿠스타', en: 'Starmie' }, usage: 25 },
      { pokemonId: 186, speciesId: 186, name: { ko: '왕구리', en: 'Politoed' }, usage: 18 },
      { pokemonId: 647, speciesId: 647, name: { ko: '케르디오', en: 'Keldeo' }, usage: 14 },
      { pokemonId: 10009, speciesId: 479, name: { ko: '워시로토무', en: 'Wash Rotom' }, usage: 13 },
      { pokemonId: 73, speciesId: 73, name: { ko: '독파리', en: 'Tentacruel' }, usage: 11 },
    ],
    grass: [
      { pokemonId: 598, speciesId: 598, name: { ko: '너트령', en: 'Ferrothorn' }, usage: 27 },
      { pokemonId: 286, speciesId: 286, name: { ko: '버섯모', en: 'Breloom' }, usage: 7 },
      { pokemonId: 251, speciesId: 251, name: { ko: '세레비', en: 'Celebi' }, usage: 4 },
      { pokemonId: 591, speciesId: 591, name: { ko: '뽀록나', en: 'Amoonguss' }, usage: 4 },
      { pokemonId: 460, speciesId: 460, name: { ko: '눈설왕', en: 'Abomasnow' }, usage: 3 },
    ],
    electric: [
      { pokemonId: 10009, speciesId: 479, name: { ko: '워시로토무', en: 'Wash Rotom' }, usage: 13 },
      {
        pokemonId: 10020,
        speciesId: 642,
        name: { ko: '볼트로스 (영물폼)', en: 'Thundurus (Therian Forme)' },
        usage: 10,
      },
      { pokemonId: 462, speciesId: 462, name: { ko: '자포코일', en: 'Magnezone' }, usage: 8 },
      { pokemonId: 145, speciesId: 145, name: { ko: '썬더', en: 'Zapdos' }, usage: 2 },
      { pokemonId: 135, speciesId: 135, name: { ko: '쥬피썬더', en: 'Jolteon' }, usage: 1 },
    ],
    psychic: [
      { pokemonId: 381, speciesId: 381, name: { ko: '라티오스', en: 'Latios' }, usage: 28 },
      { pokemonId: 121, speciesId: 121, name: { ko: '아쿠스타', en: 'Starmie' }, usage: 25 },
      { pokemonId: 385, speciesId: 385, name: { ko: '지라치', en: 'Jirachi' }, usage: 19 },
      { pokemonId: 65, speciesId: 65, name: { ko: '후딘', en: 'Alakazam' }, usage: 13 },
      { pokemonId: 579, speciesId: 579, name: { ko: '란쿨루스', en: 'Reuniclus' }, usage: 9 },
    ],
    ice: [
      {
        pokemonId: 10022,
        speciesId: 646,
        name: { ko: '블랙큐레무', en: 'Black Kyurem' },
        usage: 8,
      },
      { pokemonId: 473, speciesId: 473, name: { ko: '맘모꾸리', en: 'Mamoswine' }, usage: 5 },
      { pokemonId: 460, speciesId: 460, name: { ko: '눈설왕', en: 'Abomasnow' }, usage: 3 },
      { pokemonId: 461, speciesId: 461, name: { ko: '포푸니라', en: 'Weavile' }, usage: 2 },
    ],
    dragon: [
      { pokemonId: 381, speciesId: 381, name: { ko: '라티오스', en: 'Latios' }, usage: 28 },
      { pokemonId: 445, speciesId: 445, name: { ko: '한카리아스', en: 'Garchomp' }, usage: 22 },
      { pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 17 },
      {
        pokemonId: 10022,
        speciesId: 646,
        name: { ko: '블랙큐레무', en: 'Black Kyurem' },
        usage: 8,
      },
      { pokemonId: 380, speciesId: 380, name: { ko: '라티아스', en: 'Latias' }, usage: 6 },
    ],
    dark: [
      { pokemonId: 248, speciesId: 248, name: { ko: '마기라스', en: 'Tyranitar' }, usage: 25 },
      { pokemonId: 635, speciesId: 635, name: { ko: '삼삼드래', en: 'Hydreigon' }, usage: 4 },
      { pokemonId: 560, speciesId: 560, name: { ko: '곤율거니', en: 'Scrafty' }, usage: 3 },
      { pokemonId: 461, speciesId: 461, name: { ko: '포푸니라', en: 'Weavile' }, usage: 2 },
      { pokemonId: 625, speciesId: 625, name: { ko: '절각참', en: 'Bisharp' }, usage: 2 },
    ],
  },
  gen6plus: {
    normal: [
      { pokemonId: 242, speciesId: 242, name: { ko: '해피너스', en: 'Blissey' }, usage: 3 },
      { pokemonId: 901, speciesId: 901, name: { ko: '다투곰', en: 'Ursaluna' }, usage: 3 },
      { pokemonId: 925, speciesId: 925, name: { ko: '파밀리쥐', en: 'Maushold' }, usage: 2 },
      { pokemonId: 876, speciesId: 876, name: { ko: '에써르', en: 'Indeedee' }, usage: 1 },
      {
        pokemonId: 10239,
        speciesId: 571,
        name: { ko: '조로아크 (히스이의 모습)', en: 'Zoroark (Hisuian Form)' },
        usage: 1,
      },
    ],
    fighting: [
      { pokemonId: 984, speciesId: 984, name: { ko: '위대한엄니', en: 'Great Tusk' }, usage: 28 },
      { pokemonId: 889, speciesId: 889, name: { ko: '자마젠타', en: 'Zamazenta' }, usage: 14 },
      { pokemonId: 1006, speciesId: 1006, name: { ko: '무쇠무인', en: 'Iron Valiant' }, usage: 14 },
      { pokemonId: 257, speciesId: 257, name: { ko: '번치코', en: 'Blaziken' }, usage: 3 },
      { pokemonId: 701, speciesId: 701, name: { ko: '루차불', en: 'Hawlucha' }, usage: 2 },
    ],
    flying: [
      { pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 15 },
      { pokemonId: 472, speciesId: 472, name: { ko: '글라이온', en: 'Gliscor' }, usage: 12 },
      { pokemonId: 823, speciesId: 823, name: { ko: '아머까오', en: 'Corviknight' }, usage: 12 },
      {
        pokemonId: 10021,
        speciesId: 645,
        name: { ko: '랜드로스 (영물폼)', en: 'Landorus (Therian Forme)' },
        usage: 10,
      },
      { pokemonId: 145, speciesId: 145, name: { ko: '썬더', en: 'Zapdos' }, usage: 6 },
    ],
    poison: [
      {
        pokemonId: 10172,
        speciesId: 199,
        name: { ko: '야도킹 (가라르의 모습)', en: 'Slowking (Galarian Form)' },
        usage: 11,
      },
      { pokemonId: 970, speciesId: 970, name: { ko: '킬라플로르', en: 'Glimmora' }, usage: 11 },
      { pokemonId: 994, speciesId: 994, name: { ko: '무쇠독나방', en: 'Iron Moth' }, usage: 8 },
      { pokemonId: 1025, speciesId: 1025, name: { ko: '복숭악동', en: 'Pecharunt' }, usage: 6 },
      { pokemonId: 748, speciesId: 748, name: { ko: '더시마사리', en: 'Toxapex' }, usage: 4 },
    ],
    ground: [
      { pokemonId: 984, speciesId: 984, name: { ko: '위대한엄니', en: 'Great Tusk' }, usage: 28 },
      { pokemonId: 472, speciesId: 472, name: { ko: '글라이온', en: 'Gliscor' }, usage: 12 },
      {
        pokemonId: 10021,
        speciesId: 645,
        name: { ko: '랜드로스 (영물폼)', en: 'Landorus (Therian Forme)' },
        usage: 10,
      },
      { pokemonId: 990, speciesId: 990, name: { ko: '무쇠바퀴', en: 'Iron Treads' }, usage: 10 },
      { pokemonId: 1003, speciesId: 1003, name: { ko: '딩루', en: 'Ting-Lu' }, usage: 8 },
    ],
    rock: [
      { pokemonId: 970, speciesId: 970, name: { ko: '킬라플로르', en: 'Glimmora' }, usage: 11 },
      { pokemonId: 934, speciesId: 934, name: { ko: '콜로솔트', en: 'Garganacl' }, usage: 4 },
      { pokemonId: 248, speciesId: 248, name: { ko: '마기라스', en: 'Tyranitar' }, usage: 3 },
      {
        pokemonId: 10275,
        speciesId: 1017,
        name: { ko: '오거폰 (주춧돌의가면)', en: 'Ogerpon (Cornerstone Mask)' },
        usage: 1,
      },
      {
        pokemonId: 10230,
        speciesId: 59,
        name: { ko: '윈디 (히스이의 모습)', en: 'Arcanine (Hisuian Form)' },
        usage: 1,
      },
    ],
    bug: [
      { pokemonId: 212, speciesId: 212, name: { ko: '핫삼', en: 'Scizor' }, usage: 4 },
      { pokemonId: 920, speciesId: 920, name: { ko: '엑스레그', en: 'Lokix' }, usage: 3 },
      { pokemonId: 743, speciesId: 743, name: { ko: '에리본', en: 'Ribombee' }, usage: 3 },
      { pokemonId: 752, speciesId: 752, name: { ko: '깨비물거미', en: 'Araquanid' }, usage: 2 },
      {
        pokemonId: 988,
        speciesId: 988,
        name: { ko: '땅을기는날개', en: 'Slither Wing' },
        usage: 2,
      },
    ],
    ghost: [
      { pokemonId: 1000, speciesId: 1000, name: { ko: '타부자고', en: 'Gholdengo' }, usage: 22 },
      { pokemonId: 887, speciesId: 887, name: { ko: '드래펄트', en: 'Dragapult' }, usage: 11 },
      { pokemonId: 937, speciesId: 937, name: { ko: '파라블레이즈', en: 'Ceruledge' }, usage: 8 },
      { pokemonId: 1025, speciesId: 1025, name: { ko: '복숭악동', en: 'Pecharunt' }, usage: 6 },
      { pokemonId: 911, speciesId: 911, name: { ko: '라우드본', en: 'Skeledirge' }, usage: 2 },
    ],
    steel: [
      { pokemonId: 1000, speciesId: 1000, name: { ko: '타부자고', en: 'Gholdengo' }, usage: 22 },
      { pokemonId: 983, speciesId: 983, name: { ko: '대도각참', en: 'Kingambit' }, usage: 19 },
      { pokemonId: 823, speciesId: 823, name: { ko: '아머까오', en: 'Corviknight' }, usage: 12 },
      { pokemonId: 990, speciesId: 990, name: { ko: '무쇠바퀴', en: 'Iron Treads' }, usage: 10 },
      { pokemonId: 212, speciesId: 212, name: { ko: '핫삼', en: 'Scizor' }, usage: 4 },
    ],
    fire: [
      { pokemonId: 815, speciesId: 815, name: { ko: '에이스번', en: 'Cinderace' }, usage: 11 },
      { pokemonId: 937, speciesId: 937, name: { ko: '파라블레이즈', en: 'Ceruledge' }, usage: 8 },
      { pokemonId: 994, speciesId: 994, name: { ko: '무쇠독나방', en: 'Iron Moth' }, usage: 8 },
      { pokemonId: 146, speciesId: 146, name: { ko: '파이어', en: 'Moltres' }, usage: 5 },
      { pokemonId: 38, speciesId: 38, name: { ko: '나인테일', en: 'Ninetales' }, usage: 4 },
    ],
    water: [
      {
        pokemonId: 10273,
        speciesId: 1017,
        name: { ko: '오거폰 (우물의가면)', en: 'Ogerpon (Wellspring Mask)' },
        usage: 15,
      },
      { pokemonId: 594, speciesId: 594, name: { ko: '맘복치', en: 'Alomomola' }, usage: 10 },
      {
        pokemonId: 10236,
        speciesId: 503,
        name: { ko: '대검귀 (히스이의 모습)', en: 'Samurott (Hisuian Form)' },
        usage: 9,
      },
      {
        pokemonId: 1009,
        speciesId: 1009,
        name: { ko: '굽이치는물결', en: 'Walking Wake' },
        usage: 7,
      },
      { pokemonId: 730, speciesId: 730, name: { ko: '누리레느', en: 'Primarina' }, usage: 5 },
    ],
    grass: [
      {
        pokemonId: 10273,
        speciesId: 1017,
        name: { ko: '오거폰 (우물의가면)', en: 'Ogerpon (Wellspring Mask)' },
        usage: 15,
      },
      { pokemonId: 812, speciesId: 812, name: { ko: '고릴타', en: 'Rillaboom' }, usage: 6 },
      { pokemonId: 908, speciesId: 908, name: { ko: '마스카나', en: 'Meowscarada' }, usage: 4 },
      { pokemonId: 1017, speciesId: 1017, name: { ko: '오거폰', en: 'Ogerpon' }, usage: 3 },
      { pokemonId: 497, speciesId: 497, name: { ko: '샤로다', en: 'Serperior' }, usage: 2 },
    ],
    electric: [
      {
        pokemonId: 1021,
        speciesId: 1021,
        name: { ko: '날뛰는우레', en: 'Raging Bolt' },
        usage: 12,
      },
      { pokemonId: 145, speciesId: 145, name: { ko: '썬더', en: 'Zapdos' }, usage: 6 },
      { pokemonId: 10009, speciesId: 479, name: { ko: '워시로토무', en: 'Wash Rotom' }, usage: 2 },
      { pokemonId: 992, speciesId: 992, name: { ko: '무쇠손', en: 'Iron Hands' }, usage: 2 },
      { pokemonId: 894, speciesId: 894, name: { ko: '레지에레키', en: 'Regieleki' }, usage: 1 },
    ],
    psychic: [
      { pokemonId: 858, speciesId: 858, name: { ko: '브리무음', en: 'Hatterene' }, usage: 12 },
      {
        pokemonId: 10172,
        speciesId: 199,
        name: { ko: '야도킹 (가라르의 모습)', en: 'Slowking (Galarian Form)' },
        usage: 11,
      },
      {
        pokemonId: 10003,
        speciesId: 386,
        name: { ko: '테오키스 (스피드폼)', en: 'Deoxys (Speed Forme)' },
        usage: 5,
      },
      { pokemonId: 1023, speciesId: 1023, name: { ko: '무쇠감투', en: 'Iron Crown' }, usage: 4 },
      { pokemonId: 488, speciesId: 488, name: { ko: '크레세리아', en: 'Cresselia' }, usage: 3 },
    ],
    ice: [
      { pokemonId: 646, speciesId: 646, name: { ko: '큐레무', en: 'Kyurem' }, usage: 10 },
      {
        pokemonId: 10104,
        speciesId: 38,
        name: { ko: '나인테일 (알로라의 모습)', en: 'Ninetales (Alolan Form)' },
        usage: 4,
      },
      { pokemonId: 91, speciesId: 91, name: { ko: '파르셀', en: 'Cloyster' }, usage: 3 },
      { pokemonId: 461, speciesId: 461, name: { ko: '포푸니라', en: 'Weavile' }, usage: 2 },
    ],
    dragon: [
      { pokemonId: 149, speciesId: 149, name: { ko: '망나뇽', en: 'Dragonite' }, usage: 15 },
      {
        pokemonId: 1005,
        speciesId: 1005,
        name: { ko: '고동치는달', en: 'Roaring Moon' },
        usage: 15,
      },
      {
        pokemonId: 1021,
        speciesId: 1021,
        name: { ko: '날뛰는우레', en: 'Raging Bolt' },
        usage: 12,
      },
      { pokemonId: 887, speciesId: 887, name: { ko: '드래펄트', en: 'Dragapult' }, usage: 11 },
      { pokemonId: 646, speciesId: 646, name: { ko: '큐레무', en: 'Kyurem' }, usage: 10 },
    ],
    dark: [
      { pokemonId: 983, speciesId: 983, name: { ko: '대도각참', en: 'Kingambit' }, usage: 19 },
      {
        pokemonId: 1005,
        speciesId: 1005,
        name: { ko: '고동치는달', en: 'Roaring Moon' },
        usage: 15,
      },
      {
        pokemonId: 10236,
        speciesId: 503,
        name: { ko: '대검귀 (히스이의 모습)', en: 'Samurott (Hisuian Form)' },
        usage: 9,
      },
      { pokemonId: 491, speciesId: 491, name: { ko: '다크라이', en: 'Darkrai' }, usage: 9 },
      { pokemonId: 1003, speciesId: 1003, name: { ko: '딩루', en: 'Ting-Lu' }, usage: 8 },
    ],
    fairy: [
      { pokemonId: 1006, speciesId: 1006, name: { ko: '무쇠무인', en: 'Iron Valiant' }, usage: 14 },
      { pokemonId: 858, speciesId: 858, name: { ko: '브리무음', en: 'Hatterene' }, usage: 12 },
      { pokemonId: 730, speciesId: 730, name: { ko: '누리레느', en: 'Primarina' }, usage: 5 },
      { pokemonId: 36, speciesId: 36, name: { ko: '픽시', en: 'Clefable' }, usage: 5 },
      {
        pokemonId: 10104,
        speciesId: 38,
        name: { ko: '나인테일 (알로라의 모습)', en: 'Ninetales (Alolan Form)' },
        usage: 4,
      },
    ],
  },
};
