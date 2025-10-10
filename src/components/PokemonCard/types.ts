import { Pokemon } from '@/models/pokemon.model';

export type PokemonCardType = Pokemon & {
  onPress: (pokemon: Pokemon) => void;
};
