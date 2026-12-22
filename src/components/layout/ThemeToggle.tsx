'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';
import { THEME_STORAGE_KEY } from '@/constants/site';

const ICON_CLASS_NAME =
  'size-5 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]';

const handleToggle = () => {
  const { dataset } = document.documentElement;
  dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, dataset.theme);
  } catch {
    // 저장소를 막아 둔 브라우저에서는 이번 방문에만 적용한다
  }
};

export default function ThemeToggle() {
  const translate = useDictionary();

  return (
    <button type="button" onClick={handleToggle} className="-m-2 p-2 hover:text-foreground">
      <span className="sr-only dark:hidden">{translate('themeDark')}</span>
      <span className="sr-only hidden dark:inline">{translate('themeLight')}</span>
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`dark:hidden ${ICON_CLASS_NAME}`}>
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`hidden dark:block ${ICON_CLASS_NAME}`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
    </button>
  );
}
