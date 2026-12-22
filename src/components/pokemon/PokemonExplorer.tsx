'use client';

import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonCard from '@/components/pokemon/PokemonCard';
import PokemonGrid from '@/components/pokemon/PokemonGrid';
import PokemonIdSearchResult from '@/components/pokemon/PokemonIdSearchResult';
import PokemonNameSearchResult from '@/components/pokemon/PokemonNameSearchResult';
import StickyTypeFilter from '@/components/pokemon/StickyTypeFilter';
import { useDictionary } from '@/components/providers/DictionaryProvider';
import LoadError from '@/components/ui/LoadError';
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
    isSearchIndexError,
    refetchSearchIndex,
    hasNoResults,
    matchedNames,
  } = usePokemonSearch();

  const {
    data: pokemonListData,
    fetchNextPage,
    hasNextPage,
    status: listStatus,
    error: listError,
    isLoadingError: isListError,
    isFetchNextPageError,
    refetch: refetchList,
  } = usePokemonList(isIdSearch ? searchQuery : '');

  useEffect(() => {
    if (isSentinelVisible && hasNextPage && !searchQuery) fetchNextPage();
  }, [isSentinelVisible, fetchNextPage, hasNextPage, searchQuery]);

  // 목록을 내린 채 검색해도 결과를 처음부터 보여 준다
  useEffect(() => {
    if (searchQuery) window.scrollTo(0, 0);
  }, [searchQuery]);

  return (
    <div className="pb-20 xl:pt-5">
      <StickyTypeFilter>
        <SearchInput
          value={searchInput}
          onChange={setSearchInput}
          onSearch={handleImmediateSearch}
          placeholder={translate('searchPokemonPlaceholder')}
        />
      </StickyTypeFilter>
      {!searchQuery && !isListError && (
        <PokemonGrid
          isLoading={listStatus === 'pending'}
          sentinelRef={isFetchNextPageError ? undefined : sentinelRef}
        >
          {pokemonListData?.pages.flatMap((group) =>
            'results' in group
              ? group.results.map((pokemon) => (
                  <PokemonCard key={pokemon.url} pokemonIndex={pokemon.name} />
                ))
              : [],
          )}
        </PokemonGrid>
      )}
      {!searchQuery && isListError && <LoadError onRetry={refetchList} />}
      {!searchQuery && isFetchNextPageError && <LoadError onRetry={fetchNextPage} />}

      {isIdSearch && (
        <PokemonIdSearchResult
          status={listStatus}
          error={listError}
          pages={pokemonListData?.pages ?? []}
          onReset={resetSearch}
          onRetry={refetchList}
        />
      )}

      {isTextSearching && (
        <PokemonNameSearchResult
          isLoading={isSearchIndexLoading}
          isError={isSearchIndexError}
          hasNoResults={hasNoResults}
          matchedNames={matchedNames}
          onReset={resetSearch}
          onRetry={refetchSearchIndex}
        />
      )}
    </div>
  );
}
