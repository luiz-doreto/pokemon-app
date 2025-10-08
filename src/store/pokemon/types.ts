export type PokemonStorageType = {
  name: string;
  url: string;
};

export type PokemonDeck = {
  pokemons: PokemonStorageType[];
  addPokemon: (pokemon: PokemonStorageType) => void;
  removePokemon: (pokemonName: string) => void;
};
