import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { POKEMON_NATURES } from '../src/constants/natures';
import { POKEMON_TYPE_LIST, type PokemonTypeName, TOTAL_POKEMON } from '../src/constants/pokemon';
import { POPULAR_POKEMON } from '../src/constants/popularPokemon';
import {
  LATEST_TYPE_ERA_ID,
  TYPE_CHART,
  TYPE_ERAS,
  TYPE_INTRODUCED_GENERATION,
} from '../src/constants/typeChart';
import { getTypeMultiplier, isTypeInEra } from '../src/lib/typeChart';
import { extractIdFromUrl } from '../src/lib/utils';

interface LocalizedText {
  ko: string | null;
  en: string | null;
}

interface PokemonEntry {
  id: string;
  pokemonId: number;
  speciesId: number;
  name: LocalizedText;
  isBase: boolean;
  form: LocalizedText;
  types: PokemonTypeName[];
  stats: number[];
  abilities: { id: string; isHidden: boolean }[];
}

interface AbilityEntry {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
}

type Relations = Record<string, { name: PokemonTypeName }[]>;

// 고정한 PokeAPI 커밋 기준 개수. 최신화하면 늘어난 내용을 확인하고 함께 바꾼다
const EXPECTED_POKEMON_COUNT = 1286;
const EXPECTED_ABILITY_COUNT = 315;
// 실시간 API 대신 커밋을 고정한 REST 응답을 써서 언제 실행해도 결과가 같다
const API_DATA_BASE =
  'https://raw.githubusercontent.com/PokeAPI/api-data/b8b5ba7f990ced20bdffdb902685a9ea69df1931/data/api/v2';
const DATA_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/data');

const readJson = <T>(name: string): T =>
  JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf-8'));

const pokemon = readJson<PokemonEntry[]>('pokemon.json');
const abilities = readJson<AbilityEntry[]>('abilities.json');

const errors: string[] = [];
const assert = (isValid: boolean, message: string) => {
  if (!isValid) errors.push(message);
};

function checkPopularPokemon() {
  const pokemonIds = new Set(pokemon.map((mon) => mon.pokemonId));
  for (const era of TYPE_ERAS) {
    for (const type of POKEMON_TYPE_LIST) {
      const list = POPULAR_POKEMON[era.id][type];
      assert(!!list === isTypeInEra(type, era.id), `${era.id} ${type}: 사용률 목록이 시기와 다름`);
      list?.forEach((mon, index) => {
        assert(!/[a-z]/i.test(mon.name.ko), `${era.id} ${type}: 한국어 이름 없음 ${mon.name.ko}`);
        assert(pokemonIds.has(mon.pokemonId), `${era.id} ${type}: 없는 포켓몬 ${mon.pokemonId}`);
        assert(
          index === 0 || list[index - 1].usage >= mon.usage,
          `${era.id} ${type}: 사용률 순서가 다름`,
        );
      });
    }
  }
}

function checkStructure() {
  assert(
    pokemon.length === EXPECTED_POKEMON_COUNT,
    `포켓몬 수가 ${EXPECTED_POKEMON_COUNT}개가 아닙니다: ${pokemon.length}`,
  );
  assert(
    abilities.length === EXPECTED_ABILITY_COUNT,
    `특성 수가 ${EXPECTED_ABILITY_COUNT}개가 아닙니다: ${abilities.length}`,
  );
  assert(
    new Set(pokemon.map((entry) => entry.id)).size === pokemon.length,
    '포켓몬 id가 중복됩니다',
  );
  const baseSpeciesIds = pokemon.filter((entry) => entry.isBase).map((entry) => entry.speciesId);
  assert(
    baseSpeciesIds.length === TOTAL_POKEMON && new Set(baseSpeciesIds).size === TOTAL_POKEMON,
    `기본 모습이 종마다 하나씩 ${TOTAL_POKEMON}개가 아닙니다`,
  );

  const abilityIds = new Set(abilities.map((ability) => ability.id));
  const typeNames = new Set<string>(POKEMON_TYPE_LIST);
  for (const entry of pokemon) {
    assert(!!entry.name.ko && !!entry.name.en, `${entry.id}: 이름 없음`);
    assert(entry.isBase || !!entry.form.en, `${entry.id}: 영어 모습 이름 없음`);
    assert(
      entry.types.length >= 1 &&
        entry.types.length <= 2 &&
        entry.types.every((type) => typeNames.has(type)),
      `${entry.id}: 타입 이상`,
    );
    assert(
      entry.stats.length === 6 && entry.stats.every((stat) => stat >= 1 && stat <= 255),
      `${entry.id}: 능력치 이상`,
    );
    assert(
      entry.abilities.every((ability) => abilityIds.has(ability.id)),
      `${entry.id}: 모르는 특성`,
    );
  }

  assert(POKEMON_NATURES.length === 25, '성격이 25종이 아닙니다');
  assert(
    POKEMON_NATURES.filter((nature) => !nature.increased).length === 5,
    '변화 없는 성격이 5종이 아닙니다',
  );
  assert(
    new Set(POKEMON_NATURES.map((nature) => `${nature.increased}/${nature.decreased}`)).size === 21,
    '성격의 능력치 조합이 중복됩니다',
  );
}

// CSV로 만든 상성표를 PokeAPI REST 응답(현재·과거 상성)과 대조
async function checkTypeChart() {
  const relationKeys = [
    ['no_damage_to', 0],
    ['half_damage_to', 0.5],
    ['double_damage_to', 2],
  ] as const;

  const listRes = await fetch(`${API_DATA_BASE}/type/index.json`);
  if (!listRes.ok) throw new Error(`Failed to fetch type list: ${listRes.status}`);
  const typeList: { results: { name: string; url: string }[] } = await listRes.json();
  const typeIds = new Map(typeList.results.map(({ name, url }) => [name, extractIdFromUrl(url)]));

  await Promise.all(
    POKEMON_TYPE_LIST.map(async (attacker) => {
      const res = await fetch(`${API_DATA_BASE}/type/${typeIds.get(attacker)}/index.json`);
      if (!res.ok) throw new Error(`Failed to fetch type ${attacker}: ${res.status}`);
      const data: {
        name: string;
        generation: { url: string };
        damage_relations: Relations;
        past_damage_relations: { generation: { url: string }; damage_relations: Relations }[];
      } = await res.json();
      assert(data.name === attacker, `${attacker}: 대조할 타입이 다름 (${data.name})`);
      const toGeneration = (url: string) => Number(extractIdFromUrl(url));
      const past = data.past_damage_relations
        .map((entry) => ({ until: toGeneration(entry.generation.url), ...entry }))
        .sort((a, b) => a.until - b.until);

      assert(
        TYPE_INTRODUCED_GENERATION[attacker] === toGeneration(data.generation.url),
        `${attacker}: 등장 세대 불일치`,
      );

      for (const era of TYPE_ERAS) {
        const isAvailable = TYPE_INTRODUCED_GENERATION[attacker] <= era.from;
        assert(!!TYPE_CHART[era.id][attacker] === isAvailable, `${era.id} ${attacker}: 존재 여부`);
        if (!isAvailable) continue;

        const relations =
          past.find((entry) => entry.until >= era.from)?.damage_relations ?? data.damage_relations;
        for (const defender of POKEMON_TYPE_LIST) {
          if (TYPE_INTRODUCED_GENERATION[defender] > era.from) {
            assert(
              TYPE_CHART[era.id][attacker]?.[defender] === undefined,
              `${era.id} ${attacker}→${defender}: 당시 없던 타입`,
            );
            continue;
          }
          const expected =
            relationKeys.find(([key]) =>
              relations[key].some((type) => type.name === defender),
            )?.[1] ?? 1;
          const actual = getTypeMultiplier(era.id, attacker, defender);
          assert(
            actual === expected,
            `${era.id} ${attacker}→${defender}: 생성 ${actual}, API ${expected}`,
          );
        }
      }
    }),
  );
}

// 공식 도감(pokemon.com) 페이지에서 확인한 표본. 자동 수집하지 않고 직접 추가한다
function checkOfficialSamples() {
  const samples: { id: string; types: PokemonTypeName[]; weaknesses: PokemonTypeName[] }[] = [
    {
      id: 'bronzong',
      types: ['steel', 'psychic'],
      weaknesses: ['fire', 'ground', 'ghost', 'dark'],
    },
  ];
  for (const sample of samples) {
    const entry = pokemon.find((item) => item.id === sample.id);
    assert(entry?.types.join() === sample.types.join(), `${sample.id}: 공식 타입과 다름`);
    const weaknesses = POKEMON_TYPE_LIST.filter(
      (attacker) =>
        (entry?.types ?? []).reduce(
          (total, defender) => total * getTypeMultiplier(LATEST_TYPE_ERA_ID, attacker, defender),
          1,
        ) > 1,
    );
    assert(
      [...weaknesses].sort().join() === [...sample.weaknesses].sort().join(),
      `${sample.id}: 공식 약점과 다름 (${weaknesses.join()})`,
    );
  }
}

function printGaps() {
  const gaps: Record<string, string[]> = {
    '한국어 모습 이름 없음': pokemon
      .filter((entry) => !entry.isBase && !entry.form.ko)
      .map((entry) => entry.id),
    '같은 포켓몬 안에서 한국어 모습 이름 중복': pokemon
      .filter(
        (entry) =>
          entry.form.ko &&
          pokemon.some(
            (other) =>
              other !== entry &&
              other.speciesId === entry.speciesId &&
              other.form.ko === entry.form.ko,
          ),
      )
      .map((entry) => entry.id),
    '포켓몬 특성 없음': pokemon.filter((entry) => !entry.abilities.length).map((entry) => entry.id),
    '한국어 특성 이름 없음': abilities.filter((item) => !item.name.ko).map((item) => item.id),
    '한국어 특성 설명 없음': abilities
      .filter((item) => !item.description.ko)
      .map((item) => item.id),
  };
  for (const [label, ids] of Object.entries(gaps)) {
    console.log(`\n[확인 필요] ${label}: ${ids.length}개\n${ids.join(', ')}`);
  }
}

async function main() {
  checkStructure();
  checkPopularPokemon();
  checkOfficialSamples();
  await checkTypeChart();
  printGaps();

  if (errors.length) {
    console.error(`\n오류 ${errors.length}개\n${errors.join('\n')}`);
    process.exit(1);
  }
  console.log('\n오류 없음');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
