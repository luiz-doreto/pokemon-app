import usePokemonDetailsViewModel from '@/viewmodels/usePokemonDetailsViewModel';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import TypesContainer from '../TypesContainer';
import { PokemonCardType } from './types';

const PokemonCard = ({ name, url, onPress, isInDeck }: PokemonCardType) => {
  const { pokemon, imageUri } = usePokemonDetailsViewModel({ url });

  return (
    <Link
      style={[styles.container, isInDeck ? styles.selectedStyle : null]}
      href={{
        pathname: '/details/[key]',
        params: { key: url },
      }}
      asChild
    >
      <Pressable onPress={() => onPress({ name, url: imageUri || '' })}>
        <Image
          key={imageUri}
          source={{ uri: imageUri as string }}
          style={styles.image}
        />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{name}</Text>
          {pokemon && (
            <>
              <TypesContainer types={pokemon.types} />
              <View style={styles.statsRow}>
                <Text style={styles.statText}>
                  HP: {pokemon.stats[0].base_stat}
                </Text>
                <Text style={styles.statText}>
                  ATK: {pokemon.stats[1].base_stat}
                </Text>
                <Text style={styles.statText}>
                  DEF: {pokemon.stats[2].base_stat}
                </Text>
              </View>
            </>
          )}
        </View>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 10,
    marginHorizontal: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
  },
  selectedStyle: {
    borderWidth: 2,
    borderColor: 'rgba(34, 197, 94, 0.8)',
    shadowColor: 'rgba(34, 197, 94, 0.5)',
    shadowOpacity: 0.4,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    gap: 6,
  },
  image: {
    height: 150,
    width: 150,
    alignSelf: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
    color: '#fff',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '500',
  },
});

export default PokemonCard;
