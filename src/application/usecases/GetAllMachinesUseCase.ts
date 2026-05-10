// Application Layer - Get All Machines (TM & HM) Use Case
import { Machine } from '@domain/entities/GameData';
import { GameDataRepository } from '@domain/repositories/GameDataRepository';

export class GetAllMachinesUseCase {
  constructor(private gameDataRepository: GameDataRepository) {}

  async execute(): Promise<Machine[]> {
    return this.gameDataRepository.getAllMachines();
  }
}
