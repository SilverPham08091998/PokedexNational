// Commons - Pokémon Type Colors, Icons & Utilities
import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';

type MCIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export const TypeColors: Record<string, string> = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

export const TypeColorsLight: Record<string, string> = {
  normal: '#C6C6A7',
  fire: '#F5AC78',
  water: '#9DB7F5',
  electric: '#FAE078',
  grass: '#A7DB8D',
  ice: '#BCE6E6',
  fighting: '#D67873',
  poison: '#C183C1',
  ground: '#EBD69D',
  flying: '#C6B7F5',
  psychic: '#FA92B2',
  bug: '#C6D16E',
  rock: '#D1C17D',
  ghost: '#A292BC',
  dragon: '#A27DFA',
  dark: '#A29288',
  steel: '#D1D1E0',
  fairy: '#F4BDC9',
};

/** Icon name for each Pokémon type (MaterialCommunityIcons) */
export const TypeIcons: Record<string, MCIconName> = {
  normal: 'circle-outline',
  fire: 'fire',
  water: 'water',
  electric: 'flash',
  grass: 'leaf',
  ice: 'snowflake',
  fighting: 'boxing-glove',
  poison: 'skull-crossbones-outline',
  ground: 'terrain',
  flying: 'feather',
  psychic: 'eye-outline',
  bug: 'bug-outline',
  rock: 'diamond-stone',
  ghost: 'ghost-outline',
  dragon: 'trophy-outline',
  dark: 'moon-waning-crescent',
  steel: 'shield-half-full',
  fairy: 'star-four-points-outline',
};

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
