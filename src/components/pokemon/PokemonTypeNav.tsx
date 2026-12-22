'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import { POKEMON_TYPE_LIST } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { getTypeLabel } from '@/lib/typeChart';

// 영어 이름은 길어서 9칸이 되는 기준이 다르고, 넓은 화면에서도 한 줄에 다 들어가지 않는다
const COLUMN_CLASS_NAMES = { ko: 'md:grid-cols-9', en: 'lg:grid-cols-9' };
const SINGLE_ROW_CLASS_NAMES = { ko: 'xl:flex xl:justify-between', en: '' };

interface PokemonTypeNavProps {
  selectedType?: string;
  layout: 'row' | 'grid';
}

export default function PokemonTypeNav({ selectedType, layout }: PokemonTypeNavProps) {
  const language = useLang();
  const translate = useDictionary();

  return (
    <nav
      aria-label={translate('typeFilter')}
      className={`-mx-1.5 grid grid-cols-3 gap-1 min-[560px]:grid-cols-6 ${COLUMN_CLASS_NAMES[language]} ${
        layout === 'row' ? SINGLE_ROW_CLASS_NAMES[language] : ''
      }`}
    >
      {POKEMON_TYPE_LIST.map((type) => (
        // 고른 속성을 다시 누르면 전체 목록으로 돌아간다
        <Link
          key={type}
          href={type === selectedType ? `/${language}` : `/${language}/pokemon/type/${type}`}
          aria-current={type === selectedType ? 'page' : undefined}
          className="group flex h-8 w-fit shrink-0 items-center gap-1 rounded-md px-1.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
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
