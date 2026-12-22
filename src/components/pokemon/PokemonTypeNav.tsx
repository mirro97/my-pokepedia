'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import { POKEMON_TYPE_LIST } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel } from '@/lib/typeChart';

const LAYOUT_CLASS_NAMES = {
  row: '-mx-1.5 flex flex-wrap justify-between py-1',
  grid: '-mx-1.5 grid grid-cols-3 min-[560px]:grid-cols-6 lg:grid-cols-9',
};

interface PokemonTypeNavProps {
  selectedType?: string;
  layout: keyof typeof LAYOUT_CLASS_NAMES;
}

export default function PokemonTypeNav({ selectedType, layout }: PokemonTypeNavProps) {
  const language = useLang();
  const translate = useDictionary();
  // 영어 이름은 길어서 넓은 화면에서도 한 줄에 다 들어가지 않는다
  const isSingleRow = layout === 'row' && language === 'ko';

  return (
    <nav
      aria-label={translate('typeFilter')}
      className={`gap-1 ${LAYOUT_CLASS_NAMES[isSingleRow ? 'row' : 'grid']}`}
    >
      {POKEMON_TYPE_LIST.map((type) => (
        // 고른 속성을 다시 누르면 전체 목록으로 돌아간다
        <Link
          key={type}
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
