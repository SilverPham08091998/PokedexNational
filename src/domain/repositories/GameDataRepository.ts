// Domain Layer - Game Data Repository Interface
import { GameItem, GameVersion, GameVersionGroup, Machine } from '@domain/entities/GameData';

export interface GameDataRepository {
  /** Fetch all items (paginated internally) */
  getAllItems(): Promise<GameItem[]>;

  /** Fetch all TM & HM machines */
  getAllMachines(): Promise<Machine[]>;

  /** Fetch all game versions */
  getAllVersions(): Promise<GameVersion[]>;

  /** Fetch all version groups */
  getAllVersionGroups(): Promise<GameVersionGroup[]>;
}
