'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import { POKEMON_TYPE_LIST } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel } from '@/lib/typeChart';

// 모바일에서는 목록이 가로로 넘치므로 고른 속성이 보이게 옮긴다
const scrollToSelected = (link: HTMLAnchorElement | null) => {
  const nav = link?.parentElement;
  if (!nav) return;
  nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
};

const LAYOUT_CLASS_NAMES = {
  row: 'scrollbar-hidden relative -mx-4 flex overflow-x-auto px-3 py-1 md:-mx-1.5 md:flex-wrap lg:justify-between md:overflow-visible md:px-0',
  grid: '-mx-1.5 grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9',
};

interface PokemonTypeNavProps {
  selectedType?: string;
  layout: keyof typeof LAYOUT_CLASS_NAMES;
}

export default function PokemonTypeNav({ selectedType, layout }: PokemonTypeNavProps) {
  const language = useLang();
  const translate = useDictionary();

  return (
    <nav aria-label={translate('typeFilter')} className={`gap-1 ${LAYOUT_CLASS_NAMES[layout]}`}>
      {POKEMON_TYPE_LIST.map((type) => (
        // 고른 속성을 다시 누르면 전체 목록으로 돌아간다
        <Link
          key={type}
          ref={type === selectedType ? scrollToSelected : undefined}
          href={type === selectedType ? `/${language}` : `/${language}/pokemon/type/${type}`}
          aria-current={type === selectedType ? 'page' : undefined}
          className="group flex h-8 shrink-0 items-center gap-1 rounded-md px-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
        >
          <TypeIcon
            type={type}
            className="size-5 group-hover:text-type group-aria-[current=page]:text-type"
          />
          {getTypeLabel(type, language)}
        </Link>
      ))}
    </nav>
  );
}
