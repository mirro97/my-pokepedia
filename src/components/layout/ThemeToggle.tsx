'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';

const handleToggle = () => {
  const { dataset } = document.documentElement;
  dataset.theme = dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', dataset.theme);
  } catch {
    // 저장소를 막아 둔 브라우저에서는 이번 방문에만 적용한다
  }
};

export default function ThemeToggle() {
  const translate = useDictionary();

  return (
    <button type="button" onClick={handleToggle} className="hover:text-foreground">
      <span className="dark:hidden">{translate('themeDark')}</span>
      <span className="hidden dark:inline">{translate('themeLight')}</span>
    </button>
  );
}
