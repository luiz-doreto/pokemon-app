import { colors } from '@/colors';
import GradientView from '@/components/GradientView';
import PokemonCard from '@/components/PokemonCard';
import { Pokemon } from '@/models/pokemon.model';
import usePokemonViewModel from '@/viewmodels/usePokemonViewModel';
import { FlashList } from '@shopify/flash-list';
import { useCallback } from 'react';
import { StyleSheet } from 'react-native';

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
    <GradientView colors={colors.background} style={styles.container}>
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
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Catalog;
