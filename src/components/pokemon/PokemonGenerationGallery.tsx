'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import Section from '@/components/ui/Section';
import { POKEMON_GENERATION_SECTIONS } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import type { PokemonVersionsGeneration } from '@/lib/types';

interface PokemonGenerationGalleryProps {
  versions?: PokemonVersionsGeneration;
}

export default function PokemonGenerationGallery({ versions }: PokemonGenerationGalleryProps) {
  const language = useLang();
  const translate = useDictionary();

  const sprites = POKEMON_GENERATION_SECTIONS.flatMap(({ id, label, items }) => {
    // PokeAPI에는 나중에 나온 포켓몬과 모습에도 5세대풍 도트가 있다. 그 게임에 나온 것만 아이콘이 있다
    if (id === 'generation-v' && !versions?.[id]?.icons?.front_default) return [];
    const generation = versions?.[id] as Record<string, { front_default?: string }> | undefined;
    return items.flatMap((item) => {
      const src = generation?.[item.id]?.front_default;
      return src ? [{ id: item.id, label: label[language], title: item.title[language], src }] : [];
    });
  });

  if (sprites.length === 0) return null;

  return (
    <Section title={translate('pokemonAppearanceTransformationBySeries')}>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-x-2 gap-y-5 text-center text-[13px]">
        {sprites.map((sprite) => (
          <li key={sprite.id} className="flex flex-col items-center">
            <img
              src={sprite.src}
              alt=""
              width={96}
              height={96}
              loading="lazy"
              className="pixelated size-24 object-contain"
            />
            <span className="break-keep font-medium">{sprite.title}</span>
            <span className="text-muted-foreground">{sprite.label}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
