// Application Layer - Get Pokémon Detail Use Case
import { Pokemon } from '@domain/entities/Pokemon';
import { PokemonRepository } from '@domain/repositories/PokemonRepository';

export class GetPokemonDetailUseCase {
  constructor(private pokemonRepository: PokemonRepository) {}

  async execute(id: number): Promise<Pokemon> {
    return this.pokemonRepository.getPokemonDetail(id);
  }
}
