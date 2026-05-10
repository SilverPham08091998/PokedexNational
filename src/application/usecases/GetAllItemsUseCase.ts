// Application Layer - Get All Items Use Case
import { GameItem } from '@domain/entities/GameData';
import { GameDataRepository } from '@domain/repositories/GameDataRepository';

export class GetAllItemsUseCase {
  constructor(private gameDataRepository: GameDataRepository) {}

  async execute(): Promise<GameItem[]> {
    return this.gameDataRepository.getAllItems();
  }
}
