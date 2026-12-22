import type { Metadata } from 'next';
import PokemonTypeExplorer from '@/components/pokemon/PokemonTypeExplorer';
import { SITE_URL } from '@/constants/site';
import { getTypeLabel } from '@/lib/typeChart';

export const runtime = 'edge';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; type: string }>;
}): Promise<Metadata> {
  const { lang: language, type } = await params;
  const isKo = language === 'ko';
  const typeName = getTypeLabel(type, language);

  const title = isKo
    ? `${typeName} 타입 포켓몬 - 포켓몬 도감`
    : `${typeName} Type Pokemon - Pokedex`;

  const description = isKo
    ? `${typeName} 타입 포켓몬 목록을 확인하세요.`
    : `Browse all ${typeName} type Pokemon.`;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${language}/pokemon/type/${type}`,
      languages: {
        ko: `${SITE_URL}/ko/pokemon/type/${type}`,
        en: `${SITE_URL}/en/pokemon/type/${type}`,
      },
    },
    openGraph: {
      title,
      description,
      locale: isKo ? 'ko_KR' : 'en_US',
      type: 'website',
    },
  };
}

export default async function PokemonTypePage({
  params,
}: {
  params: Promise<{ lang: string; type: string }>;
}) {
  const { type } = await params;
  return <PokemonTypeExplorer type={type} />;
}
