import PokemonCard from '@/components/PokemonCard';
import { Pokemon } from '@/models/pokemon.model';
import usePokemonViewModel from '@/viewmodels/usePokemonViewModel';
import { FlashList } from '@shopify/flash-list';
import { useCallback } from 'react';
import { View } from 'react-native';

const Catalog = () => {
  const { pokemons, fetchNextPage } = usePokemonViewModel();

  const renderItem = useCallback(
    ({ item }: { item: Pokemon }) => (
      <PokemonCard
        name={item.name}
        url={item.url}
        isInDeck={item.isInDeck}
        onPress={() => {}}
      />
    ),
    []
  );
  const keyExtractor = useCallback((item: Pokemon) => item.name, []);

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <FlashList
        data={pokemons}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    </View>
  );
};

export default Catalog;
