import { fetchData } from '@/models/api/pokemonApi';
import { PokemonDetails } from '@/models/pokemonDetails.model';
import { useQuery } from '@tanstack/react-query';

const usePokemonDetailsViewModel = ({ url }: { url: string }) => {
  const { data } = useQuery<PokemonDetails>({
    queryKey: ['pokemon', url],
    queryFn: () => fetchData(url),
    refetchOnMount: false, // Making sure it is not fetched again due to FlashList's Recycler.
  });

  return {
    pokemon: data,
    imageUri: data?.sprites.front_default,
  };
};

export default usePokemonDetailsViewModel;
