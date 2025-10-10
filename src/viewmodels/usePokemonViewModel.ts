import { POKEMON_LIST_URL } from '@/constants';
import { fetchData } from '@/models/api/pokemonApi';
import { PokemonAPI } from '@/models/pokemon.model';
import { useInfiniteQuery } from '@tanstack/react-query';

const usePokemonViewModel = () => {
  const { data, isLoading, isError, fetchNextPage, hasNextPage } =
    useInfiniteQuery<PokemonAPI>({
      queryKey: ['pokemons'],
      queryFn: ({ pageParam }) => fetchData(pageParam as string),
      initialPageParam: POKEMON_LIST_URL,
      getNextPageParam: lastPage => lastPage.next,
      getPreviousPageParam: lastPage => lastPage.previous,
    });

  const pokemonList = data?.pages.flatMap(page => page.results) || [];

  return {
    pokemons: pokemonList,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
  };
};

export default usePokemonViewModel;
