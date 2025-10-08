import { PokemonAPI } from "../pokemon.model";

export const getPokemons = async (url: string): Promise<PokemonAPI> => {
 const response = await fetch(url);
 return response.json();
}
