'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import { useLang } from '@/hooks/useLang';

const MENUS = [
  { path: 'types', label: 'typeGuide' },
  { path: 'team', label: 'teamBuilder' },
] as const;

export default function MainNav({ className }: { className: string }) {
  const language = useLang();
  const pathname = usePathname();
  const translate = useDictionary();

  return (
    <nav aria-label={translate('mainMenu')} className={className}>
      {MENUS.map(({ path, label }) => {
        const href = `/${language}/${path}`;
        const isActive = pathname.startsWith(href);
        return (
          <Link
            key={path}
            href={href}
            aria-current={pathname === href ? 'page' : isActive}
            className={`font-medium hover:text-foreground ${
              isActive ? 'text-foreground' : 'text-muted-foreground'
            }`}
          >
            {translate(label)}
          </Link>
        );
      })}
    </nav>
  );
}
