'use client';

import { useDictionary } from '@/components/providers/DictionaryProvider';

export default function Footer() {
  const translate = useDictionary();

  return (
    <footer className="bg-accent text-[13px] leading-relaxed text-muted-foreground">
      <div className="page-container break-keep py-12 md:py-14">
        <p>{translate('footerPurpose')}</p>
        <p>{translate('footerRights')}</p>
        <p>
          {translate('footerSource')}{' '}
          <a
            href="https://pokeapi.co"
            target="_blank"
            rel="noreferrer"
            className="hover-chip font-semibold"
          >
            PokeAPI
          </a>
        </p>
        <p className="mt-4">© 2023 Kang, Su-Jeong. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
