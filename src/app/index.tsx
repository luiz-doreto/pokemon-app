import usePokemonViewModel from "@/viewmodels/usePokemonViewModel";
import { Text, View } from "react-native";

const Catalog = () => {
  const { pokemons, fetchNextPage } = usePokemonViewModel();

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      {pokemons.map(pk => (
        <Text key={pk.name}>{pk.name}</Text>
      ))}
    </View>
  );
}

export default Catalog;
