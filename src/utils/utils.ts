import { colors } from '@/colors';
import { PokemonTypes } from '@/types';

export const getTypeColor = (typeName: PokemonTypes) => {
  return colors.type[typeName] || colors.type.normal;
};
