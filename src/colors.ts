import { PokemonTypes } from '@/types';
import { LinearGradientProps } from 'expo-linear-gradient';

interface ColorTypes {
  background: LinearGradientProps['colors'];
  type: Record<PokemonTypes, string>;
  gradientType: Record<PokemonTypes, LinearGradientProps['colors']>;
}

export const colors: ColorTypes = {
  background: ['#667eea', '#764ba2', '#f093fb'],
  type: {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC',
  },
  gradientType: {
    normal: ['#A8A878', '#C0C090', '#D8D8A8'],
    fire: ['#F08030', '#F89858', '#FFB088'],
    water: ['#6890F0', '#80A8F8', '#98C0FF'],
    electric: ['#F8D030', '#F8DC60', '#F8E890'],
    grass: ['#78C850', '#90D868', '#A8E880'],
    ice: ['#98D8D8', '#B0E0E0', '#C8E8E8'],
    fighting: ['#C03028', '#D04840', '#E06058'],
    poison: ['#A040A0', '#B058B8', '#C070D0'],
    ground: ['#E0C068', '#E8D088', '#F0E0A8'],
    flying: ['#A890F0', '#B8A8F8', '#C8C0FF'],
    psychic: ['#F85888', '#F878A0', '#FF98B8'],
    bug: ['#A8B820', '#B8C848', '#C8D870'],
    rock: ['#B8A038', '#C8B860', '#D8C888'],
    ghost: ['#705898', '#8870B0', '#A088C8'],
    dragon: ['#7038F8', '#8858F8', '#A078FF'],
    dark: ['#705848', '#887060', '#A08878'],
    steel: ['#B8B8D0', '#C8C8D8', '#D8D8E0'],
    fairy: ['#EE99AC', '#F0B0C0', '#F8C8D8'],
  },
};
