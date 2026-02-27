// Domain Layer - Pokemon Repository Interface
import { Pokemon, PokemonListItem } from '@domain/entities/Pokemon';

export interface PokemonRepository {
  /** Get a list of Pokémon for a region (by ID range) */
  getPokemonByRange(startId: number, endId: number): Promise<PokemonListItem[]>;
  /** Get detailed Pokémon info by ID */
  getPokemonDetail(id: number): Promise<Pokemon>;
  /** Search Pokémon by name (client-side filter) */
  searchPokemon(query: string, pokemonList: PokemonListItem[]): PokemonListItem[];
}
