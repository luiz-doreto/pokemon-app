import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { storage } from '@/services/storage';
import { PokemonDeck } from './types';

export const usePokemonStore = create<PokemonDeck>()(
  persist(
    (set, get) => ({
      pokemons: [],
      addPokemon: pokemon => set({ pokemons: [...get().pokemons, pokemon] }),
      removePokemon: pokemonName =>
        set({ pokemons: get().pokemons.filter(pk => pk.name !== pokemonName) }),
    }),
    {
      name: 'pokemon-storage',
      storage: createJSONStorage(() => ({
        getItem: name => storage.getString(name) ?? null,
        setItem: (name, value) => storage.set(name, value),
        removeItem: name => storage.delete(name),
      })),
    }
  )
);
