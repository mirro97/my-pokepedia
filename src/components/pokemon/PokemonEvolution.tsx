'use client';

import Link from 'next/link';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Section from '@/components/ui/Section';
import { useLang } from '@/hooks/useLang';
import { useEvolutionChain, usePokemonSpecies } from '@/hooks/useQueries';
import type { EvolutionChainLink, EvolutionDetail } from '@/lib/types';
import { extractIdFromUrl, findLocalizedName, getSpriteUrl } from '@/lib/utils';

const getEvolutionConditions = (details: EvolutionDetail[], tradeLabel: string): string[] => {
  const conditions = details.map((detail) =>
    [detail.min_level && `Lv. ${detail.min_level}`, detail.trigger?.name === 'trade' && tradeLabel]
      .filter(Boolean)
      .join(' '),
  );
  return [...new Set(conditions.filter(Boolean))];
};

// 진화 단계별로 묶는다. 이브이처럼 갈라지면 한 단계에 여러 마리가 들어간다
const getEvolutionStages = (chain: EvolutionChainLink): EvolutionChainLink[][] => {
  const stages: EvolutionChainLink[][] = [];
  for (let stage = [chain]; stage.length > 0; stage = stage.flatMap((link) => link.evolves_to)) {
    stages.push(stage);
  }
  return stages;
};

interface EvolutionLinkProps {
  link: EvolutionChainLink;
  isCurrent: boolean;
}

function EvolutionLink({ link, isCurrent }: EvolutionLinkProps) {
  const language = useLang();
  const translate = useDictionary();
  const { data: speciesData } = usePokemonSpecies(link.species.name);
  const pokemonId = extractIdFromUrl(link.species.url);

  return (
    <Link
      href={`/${language}/pokemon/${pokemonId}`}
      aria-current={isCurrent ? 'page' : undefined}
      className="flex h-full flex-col items-center rounded-lg border px-1 py-3 text-center text-sm hover:bg-accent aria-[current=page]:bg-accent"
    >
      <img
        src={getSpriteUrl(pokemonId)}
        alt=""
        width={96}
        height={96}
        loading="lazy"
        className="pixelated"
      />
      <span className="break-keep font-semibold">
        {findLocalizedName(speciesData?.names, language) ?? link.species.name}
      </span>
      {getEvolutionConditions(link.evolution_details, translate('evolutionTrade')).map(
        (condition) => (
          <span key={condition} className="text-[13px] text-muted-foreground">
            {condition}
          </span>
        ),
      )}
    </Link>
  );
}

interface PokemonEvolutionProps {
  chainUrl?: string;
  currentSpecies: string;
}

export default function PokemonEvolution({ chainUrl, currentSpecies }: PokemonEvolutionProps) {
  const translate = useDictionary();
  const { data, isLoading, isError } = useEvolutionChain(chainUrl);
  const stages = data ? getEvolutionStages(data.chain) : [];
  const isBranched = stages.some((stage) => stage.length > 1);

  return (
    <Section title={translate('evolutionForm')}>
      {stages.length > 1 ? (
        <ol className="flex gap-2">
          {stages.map((stage) => (
            <li
              key={stage[0].species.name}
              className={
                stage.length > 1
                  ? 'grid min-w-0 flex-1 auto-rows-fr grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2'
                  : `w-[98px] min-w-0 sm:w-[132px] ${isBranched ? 'self-start' : ''}`
              }
            >
              {stage.map((link) => (
                <EvolutionLink
                  key={link.species.name}
                  link={link}
                  isCurrent={link.species.name === currentSpecies}
                />
              ))}
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-muted-foreground">
          {translate(
            isLoading
              ? 'loadingEvolutionChain'
              : isError
                ? 'failedToLoadEvolutionChain'
                : 'noEvolutionData',
          )}
        </p>
      )}
    </Section>
  );
}
