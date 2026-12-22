'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { useLang } from '@/hooks/useLang';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function Header() {
  const language = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const scrollPosition = useScrollPosition();
  const translate = useDictionary();
  const isTypeGuide = pathname.startsWith(`/${language}/types`);

  const handleLanguageChange = (newLanguage: string) => {
    const newPath = pathname.replace(/^\/(ko|en)/, `/${newLanguage}`);
    router.push(`${newPath}${window.location.search}`);
  };

  return (
    <header
      className={`z-10 w-full px-4 sm:px-12 font-bold text-lg sm:text-xl md:text-2xl bg-white fixed ${
        scrollPosition < 20 ? '' : 'border-solid border-b border-header-border'
      }`}
    >
      <div className="pb-4 pt-5 flex items-center justify-between">
        <Link href={`/${language}`} className="font-Tenada text-brand">
          {translate('myPokemonEncyclopedia')}
        </Link>
        <nav
          aria-label={translate('mainMenu')}
          className="ml-4 sm:ml-8 mr-auto text-sm sm:text-base"
        >
          <Link
            href={`/${language}/types`}
            aria-current={pathname === `/${language}/types` ? 'page' : isTypeGuide}
            className={isTypeGuide ? 'text-brand' : 'text-muted'}
          >
            {translate('typeGuide')}
          </Link>
        </nav>
        <div className="text-xs sm:text-sm items-center hidden sm:flex">
          <img className="w-4 sm:w-5" src="/images/global.png" alt="다국어" />
          <button
            type="button"
            onClick={() => handleLanguageChange('en')}
            className={`${language === 'en' ? 'text-brand' : 'text-muted'} p-1 sm:p-2`}
          >
            {translate('english')}
          </button>
          <button
            type="button"
            onClick={() => handleLanguageChange('ko')}
            className={`${language === 'ko' ? 'text-brand' : 'text-muted'} p-1 sm:p-2`}
          >
            {translate('korean')}
          </button>
        </div>
        <div className="text-xs flex items-center sm:hidden">
          <img className="w-4 sm:w-5" src="/images/global.png" alt="다국어" />
          <button
            type="button"
            className="p-1 text-brand"
            onClick={() => handleLanguageChange(language === 'ko' ? 'en' : 'ko')}
          >
            {translate('english')}
            {translate('korean')}
          </button>
        </div>
      </div>
    </header>
  );
}
