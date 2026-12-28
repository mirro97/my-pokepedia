import type { Metadata } from 'next';
import TeamBuilder from '@/components/team/TeamBuilder';
import { SITE_URL } from '@/constants/site';
import type { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/dictionaries';

export const runtime = 'edge';

interface TeamPageProps {
  params: Promise<{ lang: Locale }>;
}

export async function generateMetadata({ params }: TeamPageProps): Promise<Metadata> {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);
  const title = `${dictionary.teamBuilder} - ${dictionary.myPokemonEncyclopedia}`;
  const description = dictionary.teamBuilderDescription;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${language}/team`,
      languages: { ko: `${SITE_URL}/ko/team`, en: `${SITE_URL}/en/team` },
    },
    openGraph: {
      title,
      description,
      locale: language === 'ko' ? 'ko_KR' : 'en_US',
      type: 'website',
    },
  };
}

export default async function TeamPage({ params }: TeamPageProps) {
  const { lang: language } = await params;
  const dictionary = await getDictionary(language);

  return (
    <div className="pb-20 pt-6 md:pt-8">
      <h1 className="page-title">{dictionary.teamBuilder}</h1>
      <p className="mt-1.5 break-keep text-muted-foreground">{dictionary.teamBuilderDescription}</p>
      <TeamBuilder />
    </div>
  );
}
