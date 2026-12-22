import type { Metadata } from 'next';
import Link from 'next/link';
import TypeIcon from '@/components/type/TypeIcon';
import { POKEMON_TYPE_LIST } from '@/constants/pokemon';
import { SITE_URL } from '@/constants/site';
import { TYPE_GUIDES } from '@/constants/typeGuide';
import type { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { getTypeLabel } from '@/lib/typeChart';

export const runtime = 'edge';

interface TypeGuidePageProps {
  params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: TypeGuidePageProps): Promise<Metadata> {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);
  const title = `${dictionary.typeGuide} - ${dictionary.myPokemonEncyclopedia}`;
  const description = dictionary.typeGuideDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${language}/types`,
      languages: { ko: `${SITE_URL}/ko/types`, en: `${SITE_URL}/en/types` },
    },
    openGraph: {
      title,
      description,
      locale: language === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
    },
  };
}

export default async function TypeGuidePage({ params }: TypeGuidePageProps) {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);

  return (
    <div className="pb-20 pt-6 md:pt-8">
      <h1 className="text-[28px] font-bold leading-tight tracking-tight">{dictionary.typeGuide}</h1>
      <p className="mt-1.5 break-keep text-muted-foreground">{dictionary.typeGuideDescription}</p>
      <ul className="mt-5 grid gap-x-9 md:grid-cols-[repeat(auto-fill,minmax(340px,1fr))]">
        {POKEMON_TYPE_LIST.map((type) => (
          <li key={type} className="border-b">
            <Link
              href={`/${language}/types/${type}`}
              className="flex h-full items-start gap-2.5 px-2 py-4 hover:bg-accent"
            >
              <TypeIcon type={type} className="size-8 text-type" />
              <span className="break-keep text-sm text-muted-foreground">
                <span className="block text-base font-semibold text-foreground">
                  {getTypeLabel(type, language)}
                </span>
                {TYPE_GUIDES[type].summary[language]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
