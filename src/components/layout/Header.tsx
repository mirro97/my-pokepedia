'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import MainNav from '@/components/layout/MainNav';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { useLang } from '@/hooks/useLang';

export default function Header() {
  const language = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const translate = useDictionary();

  const handleLanguageChange = () => {
    const newPath = pathname.replace(/^\/(ko|en)/, language === 'ko' ? '/en' : '/ko');
    router.replace(`${newPath}${window.location.search}`);
  };

  return (
    <>
      {/* 바로 아래에 검색창이 붙으면 한 덩어리로 보이게 구분선을 숨긴다 */}
      <header className="sticky top-0 z-20 border-b bg-background [&:has(~main_[data-filter-collapsed])]:border-transparent">
        <div className="page-container flex h-14 items-center gap-2.5 min-[360px]:gap-4 whitespace-nowrap md:gap-6">
          <Link href={`/${language}`} className="pt-1 font-tenada text-lg font-bold md:text-2xl">
            {translate('myPokemonEncyclopedia')}
          </Link>
          <MainNav className="hidden gap-6 md:flex" />
          <div className="ml-auto flex items-center gap-2.5 min-[360px]:gap-4 text-sm font-medium text-muted-foreground md:gap-5">
            <ThemeToggle />
            <button
              type="button"
              lang={language === 'ko' ? 'en' : 'ko'}
              onClick={handleLanguageChange}
              className="hover:text-foreground"
            >
              {language === 'ko' ? 'English' : '한국어'}
            </button>
          </div>
        </div>
      </header>
      {/* 좁은 화면에서는 메뉴가 로고 줄에 들어가지 않아 아래에 따로 둔다 */}
      <MainNav className="page-container flex gap-5 pt-3 md:hidden" />
    </>
  );
}
