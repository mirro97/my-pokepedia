import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// 같은 결과를 재현할 수 있도록 PokeAPI 커밋을 고정. 최신화할 때 이 값을 바꾼다
const POKEAPI_COMMIT = 'acf7a9d3a061c6865648e8dc6ce970ae664962fc';
const CSV_BASE = `https://raw.githubusercontent.com/PokeAPI/pokeapi/${POKEAPI_COMMIT}/data/v2/csv`;

const LANGUAGE_KO = '3';
const LANGUAGE_EN = '9';
// 19 이후는 스텔라·??? 등 일반 상성표에 없는 타입
const LAST_TYPE_ID = 18;
const LATEST_GENERATION = 9;

// 상성이 실제로 바뀐 시점으로 묶은 시기
const TYPE_ERAS = [
  { id: 'gen1', from: 1, to: 1 },
  { id: 'gen2to5', from: 2, to: 5 },
  { id: 'gen6plus', from: 6, to: LATEST_GENERATION },
];

type Row = Record<string, string>;
type Chart = Record<string, Record<string, number>>;
type AbilityEntry = { id: string | undefined; isHidden: boolean };

function parseCsv(text: string): Row[] {
  const records: string[][] = [];
  let record: string[] = [];
  let field = '';
  let isQuoted = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (isQuoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        isQuoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      isQuoted = true;
    } else if (char === ',') {
      record.push(field);
      field = '';
    } else if (char === '\n') {
      records.push([...record, field]);
      record = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }
  if (field || record.length) records.push([...record, field]);

  const [header, ...body] = records;
  return body.map((values) => Object.fromEntries(header.map((key, i) => [key, values[i] ?? ''])));
}

async function fetchCsv(name: string): Promise<Row[]> {
  const res = await fetch(`${CSV_BASE}/${name}.csv`);
  if (!res.ok) throw new Error(`Failed to fetch ${name}.csv: ${res.status}`);
  return parseCsv(await res.text());
}

function groupBy(rows: Row[], key: string): Map<string, Row[]> {
  const groups = new Map<string, Row[]>();
  for (const row of rows) groups.set(row[key], [...(groups.get(row[key]) ?? []), row]);
  return groups;
}

function localized(rows: Row[], idKey: string, language: string): Map<string, Row> {
  return new Map(
    rows.filter((row) => row.local_language_id === language).map((row) => [row[idKey], row]),
  );
}

// 1배가 아닌 값만 담은 공격 → 방어 배율표
function buildChart(generation: number, types: Row[], efficacy: Row[], past: Row[]): Chart {
  const available = types.filter((type) => Number(type.generation_id) <= generation);
  const nameById = new Map(available.map((type) => [type.id, type.identifier]));
  const chart: Chart = Object.fromEntries(available.map((type) => [type.identifier, {}]));

  for (const row of efficacy) {
    const attacker = nameById.get(row.damage_type_id);
    const defender = nameById.get(row.target_type_id);
    if (!attacker || !defender) continue;

    // past 행의 generation_id는 그 값이 유지된 마지막 세대
    const override = past
      .filter(
        (old) =>
          old.damage_type_id === row.damage_type_id &&
          old.target_type_id === row.target_type_id &&
          Number(old.generation_id) >= generation,
      )
      .sort((a, b) => Number(a.generation_id) - Number(b.generation_id))[0];
    const multiplier = Number((override ?? row).damage_factor) / 100;
    if (multiplier !== 1) chart[attacker][defender] = multiplier;
  }
  return chart;
}

function latestFlavorTexts(rows: Row[], language: string, order: Map<string, number>) {
  const latest = new Map<string, Row>();
  for (const row of rows) {
    if (row.language_id !== language) continue;
    const current = latest.get(row.ability_id);
    if (
      !current ||
      (order.get(row.version_group_id) ?? 0) > (order.get(current.version_group_id) ?? 0)
    ) {
      latest.set(row.ability_id, row);
    }
  }
  return new Map([...latest].map(([id, row]) => [id, row.flavor_text.replace(/\s+/g, ' ').trim()]));
}

function writeConstant(fileName: string, body: string) {
  const outPath = path.join(ROOT, 'src/constants', fileName);
  const header = `// 자동 생성됨 — npm run generate-data\n// 출처: PokeAPI ${POKEAPI_COMMIT.slice(0, 7)}\n\n`;
  fs.writeFileSync(outPath, header + body, 'utf-8');
  execFileSync('npx', ['--no-install', 'biome', 'check', '--write', outPath], { cwd: ROOT });
}

function writePublicJson(fileName: string, data: unknown) {
  const outDir = path.join(ROOT, 'public/data');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, fileName), JSON.stringify(data), 'utf-8');
}

async function main() {
  const [
    types,
    efficacy,
    efficacyPast,
    natures,
    natureNames,
    stats,
    abilities,
    abilityNames,
    abilityTexts,
    versionGroups,
    speciesNames,
    pokemon,
    pokemonTypes,
    pokemonStats,
    pokemonAbilities,
    forms,
    formNames,
    formTypes,
  ] = await Promise.all(
    [
      'types',
      'type_efficacy',
      'type_efficacy_past',
      'natures',
      'nature_names',
      'stats',
      'abilities',
      'ability_names',
      'ability_flavor_text',
      'version_groups',
      'pokemon_species_names',
      'pokemon',
      'pokemon_types',
      'pokemon_stats',
      'pokemon_abilities',
      'pokemon_forms',
      'pokemon_form_names',
      'pokemon_form_types',
    ].map(fetchCsv),
  );

  // 타입 상성
  const mainTypes = types.filter((type) => Number(type.id) <= LAST_TYPE_ID);
  const typeNameById = new Map(mainTypes.map((type) => [type.id, type.identifier]));
  const charts = Object.fromEntries(
    TYPE_ERAS.map((era) => {
      const chart = buildChart(era.from, mainTypes, efficacy, efficacyPast);
      for (let generation = era.from + 1; generation <= era.to; generation++) {
        const other = buildChart(generation, mainTypes, efficacy, efficacyPast);
        if (JSON.stringify(other) !== JSON.stringify(chart)) {
          throw new Error(`${era.id} 안에서 상성이 다릅니다: ${generation}세대`);
        }
      }
      return [era.id, chart];
    }),
  );
  const introduced = Object.fromEntries(
    mainTypes.map((type) => [type.identifier, Number(type.generation_id)]),
  );
  // 3세대까지는 타입마다 물리(2)·특수(3)가 정해져 있었다
  const legacyClass = Object.fromEntries(
    mainTypes.map((type) => [
      type.identifier,
      { '2': 'physical', '3': 'special' }[type.damage_class_id] ?? null,
    ]),
  );
  writeConstant(
    'typeChart.ts',
    `import type { PokemonTypeName } from '@/constants/pokemon';

// from은 시기가 시작된 세대
export const TYPE_ERAS = ${JSON.stringify(TYPE_ERAS.map(({ id, from }) => ({ id, from })))} as const;

export type TypeEraId = (typeof TYPE_ERAS)[number]['id'];

export const LATEST_TYPE_ERA_ID: TypeEraId = '${TYPE_ERAS[TYPE_ERAS.length - 1].id}';

// 타입이 처음 등장한 세대
export const TYPE_INTRODUCED_GENERATION: Record<PokemonTypeName, number> = ${JSON.stringify(introduced)};

// 3세대까지 적용된 타입별 기술 분류. 4세대부터는 기술마다 다르다
export const TYPE_LEGACY_DAMAGE_CLASS: Record<PokemonTypeName, 'physical' | 'special' | null> = ${JSON.stringify(legacyClass)};

// 공격 타입 → 방어 타입 배율. 1배는 생략하고, 당시 없던 타입은 키가 없다
export const TYPE_CHART: Record<
  TypeEraId,
  Partial<Record<PokemonTypeName, Partial<Record<PokemonTypeName, number>>>>
> = ${JSON.stringify(charts)};
`,
  );

  // 성격
  const statNameById = new Map(stats.map((stat) => [stat.id, stat.identifier]));
  const natureKo = localized(natureNames, 'nature_id', LANGUAGE_KO);
  const natureEn = localized(natureNames, 'nature_id', LANGUAGE_EN);
  const natureList = natures.map((nature) => {
    const isNeutral = nature.increased_stat_id === nature.decreased_stat_id;
    return {
      id: nature.identifier,
      name: {
        ko: natureKo.get(nature.id)?.name ?? null,
        en: natureEn.get(nature.id)?.name ?? null,
      },
      increased: isNeutral ? null : statNameById.get(nature.increased_stat_id),
      decreased: isNeutral ? null : statNameById.get(nature.decreased_stat_id),
    };
  });
  writeConstant(
    'natures.ts',
    `export type NatureStat = 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed';

export interface PokemonNature {
  id: string;
  name: { ko: string; en: string };
  // 능력치 변화가 없는 성격은 null
  increased: NatureStat | null;
  decreased: NatureStat | null;
}

export const POKEMON_NATURES: PokemonNature[] = ${JSON.stringify(natureList)};
`,
  );

  // 특성
  const versionOrder = new Map(versionGroups.map((group) => [group.id, Number(group.order)]));
  const abilityKo = localized(abilityNames, 'ability_id', LANGUAGE_KO);
  const abilityEn = localized(abilityNames, 'ability_id', LANGUAGE_EN);
  const textKo = latestFlavorTexts(abilityTexts, LANGUAGE_KO, versionOrder);
  const textEn = latestFlavorTexts(abilityTexts, LANGUAGE_EN, versionOrder);
  const abilityList = abilities
    .filter((ability) => ability.is_main_series === '1')
    .map((ability) => ({
      id: ability.identifier,
      name: {
        ko: abilityKo.get(ability.id)?.name || null,
        en: abilityEn.get(ability.id)?.name || null,
      },
      description: { ko: textKo.get(ability.id) || null, en: textEn.get(ability.id) || null },
    }));
  writePublicJson('abilities.json', abilityList);

  // 포켓몬
  const abilityNameById = new Map(abilities.map((ability) => [ability.id, ability.identifier]));
  const speciesKo = localized(speciesNames, 'pokemon_species_id', LANGUAGE_KO);
  const speciesEn = localized(speciesNames, 'pokemon_species_id', LANGUAGE_EN);
  const formKo = localized(formNames, 'pokemon_form_id', LANGUAGE_KO);
  const formEn = localized(formNames, 'pokemon_form_id', LANGUAGE_EN);
  const typesByPokemon = groupBy(pokemonTypes, 'pokemon_id');
  const statsByPokemon = groupBy(pokemonStats, 'pokemon_id');
  const abilitiesByPokemon = groupBy(pokemonAbilities, 'pokemon_id');
  const formsByPokemon = groupBy(forms, 'pokemon_id');
  const typesByForm = groupBy(formTypes, 'pokemon_form_id');
  const bySlot = (a: Row, b: Row) => Number(a.slot) - Number(b.slot);

  const entriesByBattleKey = new Map<
    string,
    { abilityKey: string; formEn: string | null; abilities: AbilityEntry[] }[]
  >();
  const pokemonList = [];
  const sortedPokemon = [...pokemon].sort(
    (a, b) =>
      Number(a.species_id) - Number(b.species_id) ||
      Number(b.is_default) - Number(a.is_default) ||
      Number(a.id) - Number(b.id),
  );

  for (const mon of sortedPokemon) {
    const monForms = [...(formsByPokemon.get(mon.id) ?? [])].sort(
      (a, b) =>
        Number(b.is_default) - Number(a.is_default) || Number(a.form_order) - Number(b.form_order),
    );
    for (const form of monForms) {
      const typeRows = typesByForm.get(form.id) ?? typesByPokemon.get(mon.id) ?? [];
      const typeNames = [...typeRows].sort(bySlot).map((row) => typeNameById.get(row.type_id));
      // ??? 타입 아르세우스처럼 상성표에 없는 타입은 제외
      if (typeNames.some((name) => !name)) continue;

      const statValues = [...(statsByPokemon.get(mon.id) ?? [])]
        .sort((a, b) => Number(a.stat_id) - Number(b.stat_id))
        .map((row) => Number(row.base_stat));
      const abilityEntries = [...(abilitiesByPokemon.get(mon.id) ?? [])]
        .sort(bySlot)
        .map((row) => ({
          id: abilityNameById.get(row.ability_id),
          isHidden: row.is_hidden === '1',
        }));

      const formName = {
        ko: formKo.get(form.id)?.form_name || formKo.get(form.id)?.pokemon_name || null,
        en: formEn.get(form.id)?.form_name || formEn.get(form.id)?.pokemon_name || null,
      };
      // 외형만 다른 모습(모자, 거다이맥스 등)은 하나로 합친다.
      // 특성이 다르면 따로 두되, 이름까지 같은 모습(지가르데 10%폼 등)은 특성만 모은다
      const battleKey = JSON.stringify([mon.species_id, typeNames, statValues]);
      const abilityKey = abilityEntries
        .map((ability) => ability.id)
        .sort()
        .join();
      const siblings = entriesByBattleKey.get(battleKey) ?? [];
      if (siblings.some((sibling) => sibling.abilityKey === abilityKey)) continue;
      const sameName = siblings.find((sibling) => formName.en && sibling.formEn === formName.en);
      if (sameName) {
        sameName.abilities.push(
          ...abilityEntries.filter(
            (ability) => !sameName.abilities.some((item) => item.id === ability.id),
          ),
        );
        continue;
      }
      entriesByBattleKey.set(battleKey, [
        ...siblings,
        { abilityKey, formEn: formName.en, abilities: abilityEntries },
      ]);

      pokemonList.push({
        id: form.identifier,
        pokemonId: Number(mon.id),
        speciesId: Number(mon.species_id),
        name: {
          ko: speciesKo.get(mon.species_id)?.name ?? null,
          en: speciesEn.get(mon.species_id)?.name ?? null,
        },
        isBase: mon.is_default === '1' && form.is_default === '1',
        isBattleOnly: form.is_battle_only === '1',
        form: formName,
        types: typeNames,
        // HP, 공격, 방어, 특수공격, 특수방어, 스피드 순
        stats: statValues,
        abilities: abilityEntries,
      });
    }
  }
  writePublicJson('pokemon.json', pokemonList);

  console.log(
    `타입 ${mainTypes.length} · 성격 ${natureList.length} · 특성 ${abilityList.length} · 포켓몬 ${pokemonList.length}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
