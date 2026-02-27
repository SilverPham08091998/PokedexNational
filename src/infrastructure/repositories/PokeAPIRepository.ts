// Infrastructure - PokeAPI Repository Implementation
import { PokemonRepository } from '@domain/repositories/PokemonRepository';
import { Pokemon, PokemonListItem, PokemonType, PokemonStat } from '@domain/entities/Pokemon';
import { AppConfig } from '@config/appConfig';

const BASE_URL = AppConfig.API_BASE_URL;

// Sprite URL helper
const getSpriteUrl = (id: number): string =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

// ─── Type-safe API response interfaces ─────────────────
interface PokeAPIPokemonType {
  type: { name: string; url: string };
}

interface PokeAPIStat {
  base_stat: number;
  stat: { name: string };
}

interface PokeAPIAbility {
  ability: { name: string };
}

interface PokeAPIPokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokeAPIPokemonType[];
  stats: PokeAPIStat[];
  abilities: PokeAPIAbility[];
}

export class PokeAPIRepository implements PokemonRepository {
  // Simple in-memory cache
  private cache = new Map<string, unknown>();

  private async fetchJson<T>(url: string): Promise<T> {
    const cached = this.cache.get(url);
    if (cached) return cached as T;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`PokeAPI error: ${response.status}`);
    const data = await response.json();
    this.cache.set(url, data);
    return data as T;
  }

  async getPokemonByRange(startId: number, endId: number): Promise<PokemonListItem[]> {
    const cacheKey = `range_${startId}_${endId}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as PokemonListItem[];

    // Fetch all Pokémon in range concurrently (batched)
    const ids = Array.from({ length: endId - startId + 1 }, (_, i) => startId + i);
    const BATCH_SIZE = 20;
    const results: PokemonListItem[] = [];

    for (let i = 0; i < ids.length; i += BATCH_SIZE) {
      const batch = ids.slice(i, i + BATCH_SIZE);
      const batchResults = await Promise.all(
        batch.map(async (id) => {
          try {
            const data = await this.fetchJson<PokeAPIPokemonDetail>(`${BASE_URL}/pokemon/${id}`);
            return this.mapToListItem(data);
          } catch {
            return null;
          }
        }),
      );
      results.push(...batchResults.filter((p): p is PokemonListItem => p !== null));
    }

    this.cache.set(cacheKey, results);
    return results;
  }

  async getPokemonDetail(id: number): Promise<Pokemon> {
    const data = await this.fetchJson<PokeAPIPokemonDetail>(`${BASE_URL}/pokemon/${id}`);
    return this.mapToDetail(data);
  }

  searchPokemon(query: string, pokemonList: PokemonListItem[]): PokemonListItem[] {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return pokemonList;

    return pokemonList.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.id.toString() === lowerQuery ||
        p.types.some((t) => t.name.toLowerCase().includes(lowerQuery)),
    );
  }

  // ─── Mappers ──────────────────────────────────────────
  private mapToListItem(data: PokeAPIPokemonDetail): PokemonListItem {
    return {
      id: data.id,
      name: data.name,
      imageUrl: getSpriteUrl(data.id),
      types: data.types.map(
        (t): PokemonType => ({
          name: t.type.name,
          url: t.type.url,
        }),
      ),
    };
  }

  private mapToDetail(data: PokeAPIPokemonDetail): Pokemon {
    return {
      id: data.id,
      name: data.name,
      imageUrl: getSpriteUrl(data.id),
      types: data.types.map(
        (t): PokemonType => ({
          name: t.type.name,
          url: t.type.url,
        }),
      ),
      stats: data.stats.map(
        (s): PokemonStat => ({
          name: s.stat.name,
          value: s.base_stat,
        }),
      ),
      height: data.height,
      weight: data.weight,
      abilities: data.abilities.map((a) => a.ability.name),
    };
  }
}
