// Domain Layer - Region Entity
export interface Region {
  id: number;
  name: string;
  /** Generation string, e.g. "generation-i" */
  generation: string;
  /** Range of Pokémon IDs in this region */
  startId: number;
  endId: number;
}

/**
 * Static region data mapping — PokeAPI does not provide clean region→dex ranges,
 * so we define them manually based on official National Pokédex numbering.
 */
export const REGIONS: Region[] = [
  { id: 1, name: 'Kanto', generation: 'generation-i', startId: 1, endId: 151 },
  { id: 2, name: 'Johto', generation: 'generation-ii', startId: 152, endId: 251 },
  { id: 3, name: 'Hoenn', generation: 'generation-iii', startId: 252, endId: 386 },
  { id: 4, name: 'Sinnoh', generation: 'generation-iv', startId: 387, endId: 493 },
  { id: 5, name: 'Unova', generation: 'generation-v', startId: 494, endId: 649 },
  { id: 6, name: 'Kalos', generation: 'generation-vi', startId: 650, endId: 721 },
  { id: 7, name: 'Alola', generation: 'generation-vii', startId: 722, endId: 809 },
  { id: 8, name: 'Galar', generation: 'generation-viii', startId: 810, endId: 905 },
  { id: 9, name: 'Paldea', generation: 'generation-ix', startId: 906, endId: 1025 },
];
