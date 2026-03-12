// Commons - Pokémon Type Colors, Images & Utilities
import { ImageSourcePropType } from 'react-native';
import { typeImages } from '@assets/images';

export const TypeColors: Record<string, string> = {
  normal: '#919AA2',
  fire: '#FF9D55',
  water: '#5090D6',
  electric: '#F4D23C',
  grass: '#63BC5A',
  ice: '#73CEC0',
  fighting: '#CE416B',
  poison: '#B567CE',
  ground: '#D97845',
  flying: '#89AAE3',
  psychic: '#FA7179',
  bug: '#91C12F',
  rock: '#C5B78C',
  ghost: '#5269AD',
  dragon: '#0B6DC3',
  dark: '#5A5465',
  steel: '#5A8EA2',
  fairy: '#EC8FE6',
};

export const TypeColorsLight: Record<string, string> = {
  normal: '#F1F2F3',
  fire: '#FCF3EB',
  water: '#EBF1F8',
  electric: '#FBF8E9',
  grass: '#EDF6EC',
  ice: '#F1FBF9',
  fighting: '#F8E9EE',
  poison: '#F5EDF8',
  ground: '#F9EFEA',
  flying: '#F1F4FA',
  psychic: '#FCEEEF',
  bug: '#F1F6E8',
  rock: '#F7F5F1',
  ghost: '#EBEDF4',
  dragon: '#E4EEF6',
  dark: '#ECEBED',
  steel: '#ECF1F3',
  fairy: '#FBF1FA',
};

/** Image source for each Pokémon type */
export const TypeImages: Record<string, ImageSourcePropType> = typeImages;

/** All 18 Pokémon types */
export const ALL_TYPES = Object.keys(TypeColors);

/** Capitalize first letter */
export const capitalizeType = (type: string): string =>
  type.charAt(0).toUpperCase() + type.slice(1);

/** Format Pokémon ID to #001 format */
export const formatPokemonId = (id: number): string => `#${id.toString().padStart(3, '0')}`;

/** Capitalize Pokémon name */
export const formatPokemonName = (name: string): string =>
  name
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
