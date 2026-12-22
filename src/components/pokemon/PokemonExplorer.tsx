'use client';

import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import PokemonIdSearchResult from '@/components/pokemon/PokemonIdSearchResult';
import PokemonNameSearchResult from '@/components/pokemon/PokemonNameSearchResult';
import StickyTypeFilter from '@/components/pokemon/StickyTypeFilter';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import SearchInput from '@/components/ui/SearchInput';
import { usePokemonSearch } from '@/hooks/usePokemonSearch';
import { usePokemonList } from '@/hooks/useQueries';

export default function PokemonExplorer() {
  const [sentinelRef, isSentinelVisible] = useInView();
  const translate = useDictionary();

  const {
    searchInput,
    setSearchInput,
    searchQuery,
    handleImmediateSearch,
    resetSearch,
    isIdSearch,
    isTextSearching,
    isSearchIndexLoading,
    hasNoResults,
    searchResults,
  } = usePokemonSearch();

  const {
    data: pokemonListData,
    fetchNextPage,
    hasNextPage,
    status: listStatus,
    error: listError,
  } = usePokemonList(isIdSearch ? searchQuery : '');

  useEffect(() => {
    if (isSentinelVisible && hasNextPage && !searchQuery) fetchNextPage();
  }, [isSentinelVisible, fetchNextPage, hasNextPage, searchQuery]);

  // 목록을 내린 채 검색해도 결과를 처음부터 보여 준다
  useEffect(() => {
    if (searchQuery) window.scrollTo(0, 0);
  }, [searchQuery]);

  return (
    <div className="pb-20 pt-2 md:pt-5">
      <StickyTypeFilter>
        <SearchInput
          value={searchInput}
          onChange={setSearchInput}
          onSearch={handleImmediateSearch}
          placeholder={translate('searchPokemonPlaceholder')}
        />
      </StickyTypeFilter>
      {!searchQuery && (
        <PokemonGrid isLoading={listStatus === 'pending'} sentinelRef={sentinelRef}>
          {pokemonListData?.pages.flatMap((group) =>
            'results' in group
              ? group.results.map((pokemon) => (
                  <PokemonCard key={pokemon.url} pokemonIndex={pokemon.name} />
                ))
              : [],
          )}
        </PokemonGrid>
      )}

      {isIdSearch && (
        <PokemonIdSearchResult
          status={listStatus}
          error={listError}
          pages={pokemonListData?.pages ?? []}
          onReset={resetSearch}
        />
      )}

      {isTextSearching && (
        <PokemonNameSearchResult
          isLoading={isSearchIndexLoading}
          hasNoResults={hasNoResults}
          searchResults={searchResults}
          onReset={resetSearch}
        />
      )}
    </div>
  );
}
