import { colors } from '@/colors';
import GradientView from '@/components/GradientView';
import { PokemonTypes } from '@/types';
import usePokemonDetailsViewModel from '@/viewmodels/usePokemonDetailsViewModel';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

const Details = () => {
  const { key } = useLocalSearchParams();
  const { pokemon } = usePokemonDetailsViewModel({
    url: key as string,
  });

  const pokemonType = pokemon?.types[0].type.name as PokemonTypes;

  return (
    <GradientView
      colors={colors.gradientType[pokemonType || 'normal']}
      style={styles.container}
    >
      <Text>Details {pokemon?.name}</Text>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Details;
