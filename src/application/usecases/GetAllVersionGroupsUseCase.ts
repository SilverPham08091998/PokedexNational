// Application Layer - Get All Version Groups Use Case
import { GameVersionGroup } from '@domain/entities/GameData';
import { GameDataRepository } from '@domain/repositories/GameDataRepository';

export class GetAllVersionGroupsUseCase {
  constructor(private gameDataRepository: GameDataRepository) {}

  async execute(): Promise<GameVersionGroup[]> {
    return this.gameDataRepository.getAllVersionGroups();
  }
}
