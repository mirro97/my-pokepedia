import type { Metadata } from 'next';
import Link from 'next/link';
import PokemonDetailBox from '@/components/pokemon/PokemonDetailBox';
import { getButtonClassName } from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { SITE_URL } from '@/constants/site';
import { fetchPokemonDetail } from '@/lib/api';
import { getDictionary } from '@/lib/i18n/dictionaries';
import type { PokemonDetailType, PokemonForm, PokemonSpecies } from '@/lib/types';
import { getErrorStatus, getLocalizedPokemonInfo } from '@/lib/utils';

export const runtime = 'edge';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}): Promise<Metadata> {
  const { lang: language, id } = await params;

  try {
    const { pokemon, species, form } = await fetchPokemonDetail(id);

    const { name, description, image } = getLocalizedPokemonInfo(pokemon, species, language, form);

    const title =
      language === 'ko'
        ? `${name} - 포켓몬 도감 #${species.id}`
        : `${name} - Pokemon Pokedex #${species.id}`;

    return {
      title,
      description,
      alternates: {
        canonical: `${SITE_URL}/${language}/pokemon/${id}`,
        languages: {
          ko: `${SITE_URL}/ko/pokemon/${id}`,
          en: `${SITE_URL}/en/pokemon/${id}`,
        },
      },
      openGraph: {
        title,
        description,
        images: image ? [{ url: image, width: 475, height: 475 }] : [],
        type: 'article',
        locale: language === 'ko' ? 'ko_KR' : 'en_US',
      },
      twitter: {
        card: 'summary',
        title,
        description,
        images: image ? [image] : [],
      },
    };
  } catch {
    return { title: 'Pokemon Not Found' };
  }
}

function PokemonJsonLd({
  pokemon,
  species,
  form,
  language,
}: {
  pokemon: PokemonDetailType;
  species: PokemonSpecies;
  form?: PokemonForm;
  language: string;
}) {
  const { name, description, image } = getLocalizedPokemonInfo(pokemon, species, language, form);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    name,
    description,
    image,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/${language}/pokemon/${pokemon.id}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function PokemonDetailPage({
  params,
}: {
  params: Promise<{ lang: string; id: string }>;
}) {
  const { lang: language, id } = await params;

  try {
    const { pokemon, species, form } = await fetchPokemonDetail(id);

    return (
      <>
        <PokemonJsonLd pokemon={pokemon} species={species} form={form} language={language} />
        <PokemonDetailBox
          pokemonInfo={pokemon}
          pokemonSpeciesInfo={species}
          pokemonFormInfo={form}
        />
      </>
    );
  } catch (error) {
    const dictionary = await getDictionary(language);
    const isNotFound = getErrorStatus(error) === 404;
    return (
      <EmptyState
        title={isNotFound ? dictionary.noResults : dictionary.searchFailed}
        description={isNotFound ? dictionary.pokemonNotFoundHint : dictionary.searchFailedHint}
      >
        <Link href={`/${language}`} className={getButtonClassName('outline')}>
          {dictionary.searchAll}
        </Link>
      </EmptyState>
    );
  }
}
