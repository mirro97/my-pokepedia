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
    <div className="w-full max-w-screen-lg mx-auto py-24 px-4 sm:px-12 flex-1">
      <h1 className="text-2xl font-bold">{dictionary.typeGuide}</h1>
      <div className="mt-2">{dictionary.typeGuideDescription}</div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {POKEMON_TYPE_LIST.map((type) => (
          <li key={type}>
            <Link
              href={`/${language}/types/${type}`}
              className="h-full p-5 bg-white rounded-2xl shadow-md hover:shadow-lg"
            >
              <span className="flex items-center gap-3 text-lg font-bold">
                <TypeIcon type={type} />
                {getTypeLabel(type, language)}
              </span>
              <span className="mt-3 text-sm">{TYPE_GUIDES[type].summary[language]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
