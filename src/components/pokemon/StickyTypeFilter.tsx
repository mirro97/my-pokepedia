'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonTypeNav from '@/components/pokemon/PokemonTypeNav';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { getButtonClassName } from '@/components/ui/Button';

const PANEL_ID = 'type-filter-panel';

// 내용은 본문 폭에 맞추고 배경만 화면 끝까지 채운다
const FULL_WIDTH_BACKGROUND =
  "before:absolute before:inset-y-0 before:left-[calc(50%-50vw)] before:-z-10 before:w-screen before:border-b before:border-border before:bg-background before:content-['']";

interface StickyTypeFilterProps {
  selectedType?: string;
  // 스크롤해도 위에 남는 검색창이나 제목
  children: ReactNode;
}

// children은 늘 위에 붙어 있고, 속성 필터는 화면 위로 지나가면 버튼으로 접힌다
// 한국어 필터가 한 줄에 들어가지 않는 폭(1280px 미만)에서는 처음부터 버튼으로 접어 둔다
export default function StickyTypeFilter({ selectedType, children }: StickyTypeFilterProps) {
  const translate = useDictionary();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const { ref: filterRef, inView: isFilterVisible } = useInView({
    initialInView: true,
    // 위에 붙은 로고 줄과 막대에 가려진 만큼은 보이지 않는 것으로 친다
    rootMargin: '-116px 0px 0px',
    onChange: (inView) => {
      if (inView) setIsOpen(false);
    },
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-10 cursor-default bg-black/25 transition-[opacity,visibility] duration-200 motion-reduce:transition-none ${
          isOpen ? '' : 'invisible opacity-0'
        }`}
      />
      <div
        data-filter-collapsed={!isFilterVisible || undefined}
        className={`sticky top-14 z-10 mb-4 pb-2 pt-[9px] xl:mb-0 ${FULL_WIDTH_BACKGROUND} ${
          isFilterVisible || isOpen ? 'before:!border-transparent' : ''
        }`}
      >
        <div className="flex min-h-11 items-center gap-2">
          <div className="min-w-0 flex-1">{children}</div>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={PANEL_ID}
            onClick={() => setIsOpen((prev) => !prev)}
            className={`${getButtonClassName('ghost')} -mr-2 shrink-0 gap-1 !px-2 ${
              isFilterVisible ? 'xl:hidden' : ''
            }`}
          >
            {translate('typeFilter')}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className={`size-4 fill-none stroke-current stroke-[1.5] transition-transform duration-200 motion-reduce:transition-none ${
                isOpen ? 'rotate-180' : ''
              }`}
            >
              <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div
          id={PANEL_ID}
          className={`absolute inset-x-0 top-full z-[1] pb-4 pt-1 transition-[opacity,transform,visibility] duration-200 before:shadow-lg motion-reduce:transition-none ${FULL_WIDTH_BACKGROUND} ${
            isOpen ? '' : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <PokemonTypeNav selectedType={selectedType} layout="grid" />
        </div>
      </div>
      <div ref={filterRef} className="mb-8 mt-1 hidden xl:block">
        <PokemonTypeNav selectedType={selectedType} layout="row" />
      </div>
    </>
  );
}
