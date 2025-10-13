import { POKEMON_LIST_URL } from '@/constants';
import { fetchData } from '@/models/api/pokemonApi';
import { QueryClient } from '@tanstack/react-query';

export const client = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

export const prefetchPokemons = async () => {
  await client.ensureQueryData({
    queryKey: ['pokemons'],
    queryFn: () => fetchData(POKEMON_LIST_URL),
  });
};
