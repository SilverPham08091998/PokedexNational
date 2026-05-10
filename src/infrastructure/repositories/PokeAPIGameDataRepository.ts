// Infrastructure - PokeAPI Game Data Repository Implementation
import { GameDataRepository } from '@domain/repositories/GameDataRepository';
import { GameItem, GameVersion, GameVersionGroup, Machine } from '@domain/entities/GameData';
import { AppConfig } from '@config/appConfig';

const BASE_URL = AppConfig.API_BASE_URL;

// ─── PokeAPI response interfaces ───────────────────────

interface NamedResource {
  name: string;
  url: string;
}

interface PaginatedResponse {
  count: number;
  results: NamedResource[];
}

interface PokeAPIItemEffectEntry {
  short_effect: string;
  language: { name: string };
}

interface PokeAPIItemDetail {
  id: number;
  name: string;
  cost: number;
  category: { name: string };
  effect_entries: PokeAPIItemEffectEntry[];
  sprites: { default: string | null };
}

interface PokeAPIMachineDetail {
  id: number;
  item: NamedResource;
  move: NamedResource;
  version_group: NamedResource;
}

interface PokeAPIVersionDetail {
  id: number;
  name: string;
  version_group: NamedResource;
}

interface PokeAPIVersionGroupDetail {
  id: number;
  name: string;
  generation: NamedResource;
  versions: NamedResource[];
}

// ─── Helpers ────────────────────────────────────────────

/** Extract numeric ID from a PokeAPI resource URL */
const extractId = (url: string): number => {
  const parts = url.replace(/\/$/, '').split('/');
  return parseInt(parts[parts.length - 1], 10);
};

const BATCH_SIZE = 30;

export class PokeAPIGameDataRepository implements GameDataRepository {
  private cache = new Map<string, unknown>();

  // ─── Items ────────────────────────────────────────────

  async getAllItems(): Promise<GameItem[]> {
    const cacheKey = 'all_items';
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as GameItem[];

    // 1. Get full item list
    const list = await this.fetchJson<PaginatedResponse>(`${BASE_URL}/item?limit=2000`);

    // 2. Fetch details in batches (limit to first 500 for performance)
    const limitedList = list.results.slice(0, 500);
    const items: GameItem[] = [];

    for (let i = 0; i < limitedList.length; i += BATCH_SIZE) {
      const batch = limitedList.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(
        batch.map(async (entry) => {
          try {
            const detail = await this.fetchJson<PokeAPIItemDetail>(entry.url);
            return this.mapToGameItem(detail);
          } catch {
            return null;
          }
        }),
      );
      items.push(...batchResults.filter((item): item is GameItem => item !== null));
    }

    this.cache.set(cacheKey, items);
    return items;
  }

  // ─── Machines (TM & HM) ──────────────────────────────

  async getAllMachines(): Promise<Machine[]> {
    const cacheKey = 'all_machines';
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as Machine[];

    // 1. Get the full list of machines
    const list = await this.fetchJson<PaginatedResponse>(`${BASE_URL}/machine?limit=2000`);

    // 2. Fetch details in batches (limit to 500 for performance)
    const limitedList = list.results.slice(0, 500);
    const machines: Machine[] = [];

    for (let i = 0; i < limitedList.length; i += BATCH_SIZE) {
      const batch = limitedList.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(
        batch.map(async (entry) => {
          try {
            const detail = await this.fetchJson<PokeAPIMachineDetail>(entry.url);
            return this.mapToMachine(detail);
          } catch {
            return null;
          }
        }),
      );
      machines.push(...batchResults.filter((m): m is Machine => m !== null));
    }

    this.cache.set(cacheKey, machines);
    return machines;
  }

  // ─── Versions ─────────────────────────────────────────

  async getAllVersions(): Promise<GameVersion[]> {
    const cacheKey = 'all_versions';
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as GameVersion[];

    const list = await this.fetchJson<PaginatedResponse>(`${BASE_URL}/version?limit=100`);

    const versions: GameVersion[] = [];

    for (let i = 0; i < list.results.length; i += BATCH_SIZE) {
      const batch = list.results.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(
        batch.map(async (entry) => {
          try {
            const detail = await this.fetchJson<PokeAPIVersionDetail>(entry.url);
            // Fetch version group to get generation
            const vgDetail = await this.fetchJson<PokeAPIVersionGroupDetail>(
              detail.version_group.url,
            );
            return this.mapToGameVersion(detail, vgDetail);
          } catch {
            return null;
          }
        }),
      );
      versions.push(...batchResults.filter((v): v is GameVersion => v !== null));
    }

    this.cache.set(cacheKey, versions);
    return versions;
  }

  // ─── Version Groups ───────────────────────────────────

  async getAllVersionGroups(): Promise<GameVersionGroup[]> {
    const cacheKey = 'all_version_groups';
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as GameVersionGroup[];

    const list = await this.fetchJson<PaginatedResponse>(`${BASE_URL}/version-group?limit=100`);

    const groups: GameVersionGroup[] = [];

    for (let i = 0; i < list.results.length; i += BATCH_SIZE) {
      const batch = list.results.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(
        batch.map(async (entry) => {
          try {
            const detail = await this.fetchJson<PokeAPIVersionGroupDetail>(entry.url);
            return this.mapToVersionGroup(detail);
          } catch {
            return null;
          }
        }),
      );
      groups.push(...batchResults.filter((g): g is GameVersionGroup => g !== null));
    }

    this.cache.set(cacheKey, groups);
    return groups;
  }

  // ─── Private helpers ──────────────────────────────────

  private async fetchJson<T>(url: string): Promise<T> {
    const cached = this.cache.get(url);
    if (cached) return cached as T;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`PokeAPI error: ${response.status}`);
    const data = await response.json();
    this.cache.set(url, data);
    return data as T;
  }

  // ─── Mappers ──────────────────────────────────────────

  private mapToGameItem(data: PokeAPIItemDetail): GameItem {
    const effectEntry = data.effect_entries.find((e) => e.language.name === 'en');
    return {
      id: data.id,
      name: data.name,
      spriteUrl: data.sprites?.default ?? null,
      category: data.category?.name ?? 'unknown',
      effect: effectEntry?.short_effect ?? '',
      cost: data.cost,
    };
  }

  private mapToMachine(data: PokeAPIMachineDetail): Machine {
    return {
      id: data.id,
      machineName: data.item.name,
      moveName: data.move.name,
      moveType: null, // Will be enriched lazily if needed
      versionGroup: data.version_group.name,
    };
  }

  private mapToGameVersion(
    version: PokeAPIVersionDetail,
    versionGroup: PokeAPIVersionGroupDetail,
  ): GameVersion {
    return {
      id: version.id,
      name: version.name,
      versionGroup: versionGroup.name,
      generation: versionGroup.generation.name,
    };
  }

  private mapToVersionGroup(data: PokeAPIVersionGroupDetail): GameVersionGroup {
    return {
      id: data.id,
      name: data.name,
      generation: data.generation.name,
      versions: data.versions.map((v) => ({
        id: extractId(v.url),
        name: v.name,
      })),
    };
  }
}
