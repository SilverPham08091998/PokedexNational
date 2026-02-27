// Application Layer - Get Pokémon List Use Case
import { PokemonListItem } from '@domain/entities/Pokemon';
import { PokemonRepository } from '@domain/repositories/PokemonRepository';

export class GetPokemonListUseCase {
  constructor(private pokemonRepository: PokemonRepository) {}

  async execute(startId: number, endId: number): Promise<PokemonListItem[]> {
    return this.pokemonRepository.getPokemonByRange(startId, endId);
  }
}
