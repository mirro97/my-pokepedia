import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = 'https://pokeapi.co/api/v2';
const LANGUAGES = ['ko', 'en'] as const;

type PokemonNames = Record<(typeof LANGUAGES)[number], Record<number, string>>;

async function fetchTotalCount(): Promise<number> {
  const res = await fetch(`${BASE_URL}/pokemon-species?limit=1`);
  if (!res.ok) throw new Error(`Failed to fetch species count: ${res.status}`);
  const data = await res.json();
  return data.count;
}

async function fetchNames(
  id: number,
  retries = 3,
): Promise<{ language: { name: string }; name: string }[]> {
  let lastError: unknown;
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const res = await fetch(`${BASE_URL}/pokemon-species/${id}`);
      if (!res.ok) throw new Error(`${res.status}`);
      const data = await res.json();
      return data.names;
    } catch (error) {
      lastError = error;
      if (attempt < retries - 1) {
        await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
      }
    }
  }
  // 일부가 빠진 채로 이름표를 덮어쓰지 않게 멈춘다
  throw new Error(`Failed to fetch Pokemon #${id} after ${retries} retries`, { cause: lastError });
}

async function main() {
  const total = await fetchTotalCount();
  console.log(`Fetching Korean and English names for ${total} Pokemon...`);

  const pokemonNames: PokemonNames = { ko: {}, en: {} };
  const BATCH_SIZE = 20;

  for (let i = 1; i <= total; i += BATCH_SIZE) {
    const batch = Array.from({ length: Math.min(BATCH_SIZE, total - i + 1) }, (_, idx) => i + idx);
    const results = await Promise.all(
      batch.map(async (id) => {
        const names = await fetchNames(id);
        return { id, names };
      }),
    );
    for (const { id, names } of results) {
      for (const language of LANGUAGES) {
        const name = names.find((entry) => entry.language.name === language)?.name;
        if (name) pokemonNames[language][id] = name;
        else console.warn(`#${id}: ${language} 이름이 없습니다`);
      }
    }
    console.log(`Progress: ${Math.min(i + BATCH_SIZE - 1, total)}/${total}`);
  }

  const output = `// 자동 생성됨 — npm run generate-names
// 생성일: ${new Date().toISOString().split('T')[0]}
// 총 ${Object.keys(pokemonNames.ko).length}개 포켓몬

export const POKEMON_NAMES: Record<string, Record<number, string>> = ${JSON.stringify(pokemonNames, null, 2)};
`;

  const outPath = path.resolve(__dirname, '../src/constants/pokemonNames.ts');
  fs.writeFileSync(outPath, output, 'utf-8');
  console.log(`\nDone! Written to ${outPath}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
