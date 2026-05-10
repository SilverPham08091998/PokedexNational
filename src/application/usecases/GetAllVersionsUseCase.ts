// Application Layer - Get All Versions Use Case
import { GameVersion } from '@domain/entities/GameData';
import { GameDataRepository } from '@domain/repositories/GameDataRepository';

export class GetAllVersionsUseCase {
  constructor(private gameDataRepository: GameDataRepository) {}

  async execute(): Promise<GameVersion[]> {
    return this.gameDataRepository.getAllVersions();
  }
}
