import PokemonCard from '@/components/PokemonCard';
import { Pokemon } from '@/models/pokemon.model';
import usePokemonViewModel from '@/viewmodels/usePokemonViewModel';
import { FlashList } from '@shopify/flash-list';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback } from 'react';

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
    <LinearGradient
      colors={['#667eea', '#764ba2', '#f093fb']}
      style={{
        flex: 1,
      }}
    >
      <FlashList
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 12 }}
        maintainVisibleContentPosition={{ disabled: true }}
        data={pokemons}
        masonry
        numColumns={2}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        onEndReached={fetchNextPage}
        onEndReachedThreshold={0.5}
      />
    </LinearGradient>
  );
};

export default Catalog;
