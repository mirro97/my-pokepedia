'use client';

import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useLang } from '@/hooks/useLang';
import {
  fetchAllPokemonNames,
  fetchByUrl,
  fetchPokedexData,
  fetchPokemon,
  fetchPokemonByType,
  fetchPokemonList,
  getFormUrl,
} from '@/lib/api';
import { getSpeciesName } from '@/lib/speciesName';
import type {
  EvolutionChain,
  NamedResource,
  PokemonAll,
  PokemonDetailType,
  PokemonForm,
} from '@/lib/types';

export const usePokemon = (nameOrId?: string) =>
  useQuery<PokemonDetailType>({
    queryKey: ['pokemon', nameOrId],
    queryFn: () => fetchPokemon(nameOrId as string),
    enabled: !!nameOrId,
  });

export const usePokemonForm = (pokemon?: PokemonDetailType) => {
  const formUrl = pokemon && getFormUrl(pokemon);
  return useQuery<PokemonForm>({
    queryKey: ['pokemon-form', formUrl],
    queryFn: () => fetchByUrl<PokemonForm>(formUrl as string),
    enabled: !!formUrl,
  });
};

export const usePokemonByType = (type?: string) =>
  useQuery({
    queryKey: ['typed-pokemonList', type],
    queryFn: () => fetchPokemonByType(type as string),
    enabled: !!type,
  });

export const usePokemonList = () =>
  useInfiniteQuery({
    queryKey: ['pokemonList'],
    queryFn: ({ pageParam }) => fetchPokemonList(pageParam),
    initialPageParam: 0,
    getNextPageParam: ({ next }) =>
      next ? Number(new URL(next).searchParams.get('offset')) : undefined,
  });

export const useEvolutionChain = (evolutionChainUrl?: string) =>
  useQuery<EvolutionChain>({
    queryKey: ['evolution-chain', evolutionChainUrl],
    queryFn: () => fetchByUrl<EvolutionChain>(evolutionChainUrl as string),
    enabled: !!evolutionChainUrl,
  });

// 아이템·기술·특성처럼 다른 응답에 들어 있는 주소로 조회한다
export const useNamedResource = <T extends NamedResource>(url?: string) =>
  useQuery<T>({
    queryKey: ['named-resource', url],
    queryFn: () => fetchByUrl<T>(url as string),
    enabled: !!url,
  });

export const usePokedexData = () =>
  useQuery({
    queryKey: ['pokedex-data'],
    queryFn: fetchPokedexData,
    staleTime: Infinity,
  });

const useAllPokemonNames = () =>
  useQuery<PokemonAll>({
    queryKey: ['allPokemonNames'],
    queryFn: () => fetchAllPokemonNames(),
    staleTime: Infinity,
  });

export const usePokemonSearchIndex = () => {
  const language = useLang();
  const { data, isLoadingError, refetch } = useAllPokemonNames();

  const searchIndex = useMemo(() => {
    if (!data?.results) return [];

    return data.results.map((pokemon) => ({
      apiName: pokemon.name,
      name: getSpeciesName(pokemon, language).toLowerCase(),
    }));
  }, [data, language]);

  return { searchIndex, isLoadingError, refetch };
};
