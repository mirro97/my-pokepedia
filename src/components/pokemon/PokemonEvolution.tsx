'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import EvolutionMethodInfo from '@/components/pokemon/EvolutionMethodInfo';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import Section from '@/components/ui/Section';
import { useLang } from '@/hooks/useLang';
import { useEvolutionChain, usePokemonSpecies } from '@/hooks/useQueries';
import { getEvolutionMethods } from '@/lib/evolution';
import type { EvolutionChainLink, PokemonBasic } from '@/lib/types';
import { extractIdFromUrl, findLocalizedName, getSpriteUrl } from '@/lib/utils';

interface EvolutionStageItem {
  link: EvolutionChainLink;
  // 앞 단계가 여러 마리일 때만 누구에게서 진화하는지 알려준다
  evolvesFrom?: PokemonBasic;
}

// 진화 단계별로 묶는다. 이브이처럼 갈라지면 한 단계에 여러 마리가 들어간다
const getEvolutionStages = (chain: EvolutionChainLink): EvolutionStageItem[][] => {
  const stages: EvolutionStageItem[][] = [];
  let stage: EvolutionStageItem[] = [{ link: chain }];
  while (stage.length > 0) {
    stages.push(stage);
    const isBranched = stage.length > 1;
    stage = stage.flatMap(({ link }) =>
      link.evolves_to
        // 피오네와 마나피처럼 진화 조건이 없는 연결은 진화가 아니다
        .filter((next) => next.evolution_details.length > 0)
        .map((next) => ({ link: next, evolvesFrom: isBranched ? link.species : undefined })),
    );
  }
  return stages;
};

interface EvolutionLinkProps extends EvolutionStageItem {
  isCurrent: boolean;
}

function EvolutionLink({ link, evolvesFrom, isCurrent }: EvolutionLinkProps) {
  const language = useLang();
  const translate = useDictionary();
  const { data: speciesData } = usePokemonSpecies(link.species.name);
  const { data: evolvesFromData } = usePokemonSpecies(evolvesFrom?.name);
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
      {evolvesFrom && (
        <span className="break-keep text-[13px] text-muted-foreground">
          {translate('evolvesFrom').replace(
            '{value}',
            findLocalizedName(evolvesFromData?.names, language) ?? evolvesFrom.name,
          )}
        </span>
      )}
      {getEvolutionMethods(link.evolution_details).map((method, index) => (
        <Fragment key={JSON.stringify(method)}>
          {index > 0 && (
            <span className="text-xs text-muted-foreground">{translate('evolutionOr')}</span>
          )}
          <EvolutionMethodInfo method={method} />
        </Fragment>
      ))}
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
              key={stage[0].link.species.name}
              className={
                stage.length > 1
                  ? 'grid min-w-0 flex-1 auto-rows-fr grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2'
                  : `w-[98px] min-w-0 sm:w-[132px] ${isBranched ? 'self-start' : ''}`
              }
            >
              {stage.map(({ link, evolvesFrom }) => (
                <EvolutionLink
                  key={link.species.name}
                  link={link}
                  evolvesFrom={evolvesFrom}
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
