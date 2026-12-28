'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import TypeIcon from '@/components/type/TypeIcon';
import CloseButton from '@/components/ui/CloseButton';
import LoadError from '@/components/ui/LoadError';
import SearchInput from '@/components/ui/SearchInput';
import { POKEMON_TYPE_LIST, type PokemonTypeName } from '@/constants/pokemon';
import { useLang } from '@/hooks/useLang';
import { usePokedexData } from '@/hooks/useQueries';
import { filterByTypes, getPokedexName, isTeamPokemon, searchTeamPokemon } from '@/lib/team';
import { getTypeLabel } from '@/lib/typeChart';
import type { PokedexPokemon } from '@/lib/types';
import { getSpriteUrl } from '@/lib/utils';

// 영어 이름은 길어서 한 줄에 다섯 개만 둔다
const TYPE_COLUMN_CLASS_NAMES = { ko: 'grid-cols-6', en: 'grid-cols-5' };

const PAGE_SIZE = 60;

interface TeamPickerDialogProps {
  onSelect: (pokemon: PokedexPokemon) => void;
  onClose: () => void;
}

export default function TeamPickerDialog({ onSelect, onClose }: TeamPickerDialogProps) {
  const language = useLang();
  const translate = useDictionary();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [searchInput, setSearchInput] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<PokemonTypeName[]>([]);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sentinelRef] = useInView({
    onChange: (inView) => {
      if (inView) setVisibleCount((count) => count + PAGE_SIZE);
    },
  });
  const { data, isLoadingError, refetch } = usePokedexData();

  useEffect(() => {
    dialogRef.current?.showModal();
    // 그냥 열면 앞에 있는 닫기 버튼이 선택된다
    dialogRef.current?.querySelector('input')?.focus();
  }, []);

  const teamPokemon = useMemo(() => data?.pokemon.filter(isTeamPokemon) ?? [], [data]);
  const results = filterByTypes(
    searchTeamPokemon(teamPokemon, searchInput, language),
    selectedTypes,
  );

  const resetList = () => {
    setVisibleCount(PAGE_SIZE);
    listRef.current?.scrollTo(0, 0);
  };

  const handleSearch = (value: string) => {
    setSearchInput(value);
    resetList();
  };

  const handleTypeClick = (type: PokemonTypeName) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((selected) => selected !== type) : [...prev, type],
    );
    resetList();
  };

  const handleSelect = (pokemon: PokedexPokemon) => {
    onSelect(pokemon);
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="team-picker-title"
      className="m-auto h-[min(560px,100dvh-2rem)] w-[calc(100%-2rem)] max-w-md rounded-xl border bg-card text-foreground shadow-lg backdrop:bg-black/40"
    >
      <div className="flex h-full flex-col">
        <div className="space-y-2 border-b px-4 py-2.5">
          <div className="flex items-center justify-between">
            <h2 id="team-picker-title" className="text-[15px] font-semibold">
              {translate('teamPickerTitle')}
            </h2>
            {/* 아이콘 끝을 입력칸 끝에 맞춘다 */}
            <div className="-mr-1.5">
              <CloseButton
                label={translate('teamPickerClose')}
                onClick={() => dialogRef.current?.close()}
              />
            </div>
          </div>
          <SearchInput
            size="sm"
            value={searchInput}
            onChange={handleSearch}
            placeholder={translate('searchPokemonPlaceholder')}
          />
          {/* 좁거나 낮은 화면에서는 목록이 가려지지 않게 한 줄로 두고 옆으로 민다 */}
          <fieldset
            className={`scrollbar-hidden -mx-4 flex min-w-0 gap-1 overflow-x-auto px-3 [@media(min-width:480px)_and_(min-height:500px)]:grid ${TYPE_COLUMN_CLASS_NAMES[language]}`}
          >
            <legend className="sr-only">{translate('typeFilter')}</legend>
            {POKEMON_TYPE_LIST.map((type) => (
              <button
                key={type}
                type="button"
                aria-pressed={selectedTypes.includes(type)}
                onClick={() => handleTypeClick(type)}
                className="group flex h-7 w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1 text-[13px] font-medium text-muted-foreground hover:bg-accent hover:text-foreground aria-pressed:bg-accent aria-pressed:text-foreground md:h-6"
              >
                <TypeIcon
                  type={type}
                  className="size-4 group-hover:text-type group-aria-pressed:text-type"
                />
                {getTypeLabel(type, language)}
              </button>
            ))}
          </fieldset>
        </div>
        <div ref={listRef} className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-3">
          {isLoadingError && <LoadError onRetry={refetch} />}
          {!isLoadingError && results.length === 0 && (
            <p className="break-keep px-4 py-10 text-center text-muted-foreground">
              {translate(data ? 'teamPickerNoResult' : 'teamPickerLoading')}
            </p>
          )}
          <ul className="relative grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-1.5">
            {results.slice(0, visibleCount).map((pokemon) => (
              <li key={pokemon.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(pokemon)}
                  className="flex h-full w-full flex-col items-center rounded-lg border px-1 pb-1.5 text-center hover:bg-accent"
                >
                  {/* 그림 파일에 있는 투명 여백만큼 당긴다 */}
                  <img
                    src={getSpriteUrl(pokemon.pokemonId)}
                    alt=""
                    loading="lazy"
                    className="pixelated -mb-0.5 -mt-1 size-16"
                  />
                  <span className="mb-1 flex gap-1">
                    {pokemon.types.map((type) => (
                      <span key={type} className="flex">
                        <TypeIcon type={type} className="size-3.5 text-type" />
                        <span className="sr-only">{getTypeLabel(type, language)}</span>
                      </span>
                    ))}
                  </span>
                  <span className="max-w-full break-keep text-[13px] font-semibold leading-tight [overflow-wrap:anywhere]">
                    {getPokedexName(pokemon, language)}
                  </span>
                </button>
              </li>
            ))}
            {/* 끝에 닿기 전에 미리 불러온다. key가 없으면 빠르게 스크롤할 때 감지가 멈춘다 */}
            {visibleCount < results.length && (
              <li
                key={visibleCount}
                ref={sentinelRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-96"
              />
            )}
          </ul>
        </div>
      </div>
    </dialog>
  );
}
