// Application Layer - Search Pokémon Use Case
import { PokemonListItem } from '@domain/entities/Pokemon';
import { PokemonRepository } from '@domain/repositories/PokemonRepository';

export class SearchPokemonUseCase {
  constructor(private pokemonRepository: PokemonRepository) {}

  execute(query: string, pokemonList: PokemonListItem[]): PokemonListItem[] {
    return this.pokemonRepository.searchPokemon(query, pokemonList);
  }
}
