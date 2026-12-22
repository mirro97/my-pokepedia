import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TypeGuideDetail from '@/components/type/TypeGuideDetail';
import { SITE_URL } from '@/constants/site';
import { TYPE_GUIDES } from '@/constants/typeGuide';
import type { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';
import { getTypeLabel, isPokemonTypeName } from '@/lib/typeChart';

export const runtime = 'edge';

interface TypeGuideDetailPageProps {
  params: Promise<{ lang: Locale; type: string }>;
}

export async function generateMetadata({ params }: TypeGuideDetailPageProps): Promise<Metadata> {
  const { lang: language, type } = await params;
  if (!isPokemonTypeName(type)) notFound();

  const dictionary = await getDictionary(language);
  const title = `${getTypeLabel(type, language)} - ${dictionary.typeGuide}`;
  const description = TYPE_GUIDES[type].summary[language];

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${language}/types/${type}`,
      languages: { ko: `${SITE_URL}/ko/types/${type}`, en: `${SITE_URL}/en/types/${type}` },
    },
    openGraph: {
      title,
      description,
      locale: language === 'ko' ? 'ko_KR' : 'en_US',
      type: 'article',
    },
  };
}

export default async function TypeGuideDetailPage({ params }: TypeGuideDetailPageProps) {
  const { type } = await params;
  if (!isPokemonTypeName(type)) notFound();
  return <TypeGuideDetail type={type} />;
}
