import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import usePokemonDetailsViewModel from '@/viewmodels/usePokemonDetailsViewModel';
import { PokemonCardType } from './types';

const PokemonCard = ({ name, url, onPress, isInDeck }: PokemonCardType) => {
  const { imageUri } = usePokemonDetailsViewModel({ url });

  return (
    <Pressable
      style={[styles.container, isInDeck ? styles.selectedStyle : null]}
      onPress={() => onPress({ name, url: imageUri || '' })}
    >
      <Image
        key={imageUri}
        source={{ uri: imageUri as string }}
        style={styles.image}
      />
      <View style={styles.textContainer}>
        <Text>{name}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFF',
    marginBottom: 10,
    marginHorizontal: 5,
    borderRadius: 12,
  },
  selectedStyle: {
    borderWidth: 2,
    borderColor: 'green',
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    height: 100,
    width: 100,
  },
});

export default PokemonCard;
