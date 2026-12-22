import type { Metadata } from 'next';
import Link from 'next/link';
import TypeTag from '@/components/type/TypeTag';
import TypeWindow from '@/components/type/TypeWindow';
import { POKEMON_TYPE_LIST } from '@/constants/pokemon';
import { SITE_URL } from '@/constants/site';
import { TYPE_GUIDES, TYPE_MASCOT_IDS } from '@/constants/typeGuide';
import type { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { getAnimatedSpriteUrlById } from '@/lib/utils';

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
      <h1 className="text-xl font-bold leading-tight tracking-tight">{dictionary.typeGuide}</h1>
      <p className="mt-1.5 break-keep text-muted-foreground">{dictionary.typeGuideDescription}</p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {POKEMON_TYPE_LIST.map((type) => (
          <li key={type}>
            <Link
              href={`/${language}/types/${type}`}
              className="flex h-full items-center gap-3.5 rounded-xl border bg-card p-2 pr-4 shadow-sm hover:bg-accent"
            >
              <TypeWindow
                type={type}
                spriteUrl={getAnimatedSpriteUrlById(TYPE_MASCOT_IDS[type])}
                className="size-[108px]"
              />
              <span className="break-keep text-sm text-muted-foreground">
                <span className="mb-1 block">
                  <TypeTag type={type} language={language} />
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
