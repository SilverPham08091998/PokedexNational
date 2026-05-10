// Infrastructure - PokeAPI Repository Implementation
import { PokemonRepository } from '@domain/repositories/PokemonRepository';
import {
  EvolutionStage,
  Pokemon,
  PokemonListItem,
  PokemonMove,
  PokemonStat,
  PokemonType,
} from '@domain/entities/Pokemon';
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

interface PokeAPIMoveVersionGroupDetail {
  level_learned_at: number;
  move_learn_method: { name: string };
  version_group: { name: string };
}

interface PokeAPIMoveEntry {
  move: { name: string; url: string };
  version_group_details: PokeAPIMoveVersionGroupDetail[];
}

interface PokeAPIPokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: PokeAPIPokemonType[];
  stats: PokeAPIStat[];
  abilities: PokeAPIAbility[];
  moves: PokeAPIMoveEntry[];
}

interface PokeAPIFlavorText {
  flavor_text: string;
  language: { name: string };
}

interface PokeAPIGenus {
  genus: string;
  language: { name: string };
}

interface PokeAPISpecies {
  gender_rate: number;
  flavor_text_entries: PokeAPIFlavorText[];
  genera: PokeAPIGenus[];
  evolution_chain: { url: string };
}

interface PokeAPIEvolutionDetail {
  min_level: number | null;
}

interface PokeAPIChainLink {
  species: { name: string; url: string };
  evolution_details: PokeAPIEvolutionDetail[];
  evolves_to: PokeAPIChainLink[];
}

interface PokeAPIEvolutionChain {
  chain: PokeAPIChainLink;
}

export class PokeAPIRepository implements PokemonRepository {
  // Simple in-memory cache
  private cache = new Map<string, unknown>();

  async getPokemonByRange(startId: number, endId: number): Promise<PokemonListItem[]> {
    const cacheKey = `range_${startId}_${endId}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached as PokemonListItem[];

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
    // Fetch pokemon data and species data in parallel
    const [pokemonData, speciesData] = await Promise.all([
      this.fetchJson<PokeAPIPokemonDetail>(`${BASE_URL}/pokemon/${id}`),
      this.fetchJson<PokeAPISpecies>(`${BASE_URL}/pokemon-species/${id}`).catch(() => null),
    ]);

    // Extract species info
    const description = this.extractDescription(speciesData);
    const category = this.extractCategory(speciesData);
    const genderRate = speciesData?.gender_rate ?? -1;

    // Fetch evolution chain
    let evolutionChain: EvolutionStage[] = [];
    if (speciesData?.evolution_chain?.url) {
      try {
        const evoData = await this.fetchJson<PokeAPIEvolutionChain>(
          speciesData.evolution_chain.url,
        );
        evolutionChain = await this.parseEvolutionChain(evoData.chain);
      } catch {
        // Evolution chain fetch failed — ignore
      }
    }

    return this.mapToDetail(pokemonData, description, category, genderRate, evolutionChain);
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

  private async fetchJson<T>(url: string): Promise<T> {
    const cached = this.cache.get(url);
    if (cached) return cached as T;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`PokeAPI error: ${response.status}`);
    const data = await response.json();
    this.cache.set(url, data);
    return data as T;
  }

  // ─── Species helpers ────────────────────────────────────
  private extractDescription(species: PokeAPISpecies | null): string {
    if (!species) return '';
    const entry = species.flavor_text_entries.find((e) => e.language.name === 'en');
    if (!entry) return '';
    // Clean up line breaks and form feeds
    return entry.flavor_text
      .replace(/[\n\f\r]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private extractCategory(species: PokeAPISpecies | null): string {
    if (!species) return '';
    const entry = species.genera.find((g) => g.language.name === 'en');
    return entry?.genus?.replace(' Pokémon', '') ?? '';
  }

  // ─── Evolution chain parser ─────────────────────────────
  private async parseEvolutionChain(chain: PokeAPIChainLink): Promise<EvolutionStage[]> {
    const stages: EvolutionStage[] = [];
    let current: PokeAPIChainLink | null = chain;

    while (current) {
      const speciesName = current.species.name;
      const minLevel =
        current.evolution_details.length > 0 ? current.evolution_details[0].min_level : null;

      try {
        // Fetch pokemon data for this stage to get id and types
        const pokemonData = await this.fetchJson<PokeAPIPokemonDetail>(
          `${BASE_URL}/pokemon/${speciesName}`,
        );
        stages.push({
          id: pokemonData.id,
          name: pokemonData.name,
          imageUrl: getSpriteUrl(pokemonData.id),
          types: pokemonData.types.map(
            (t): PokemonType => ({ name: t.type.name, url: t.type.url }),
          ),
          minLevel,
        });
      } catch {
        // Skip this stage if fetch fails
      }

      // Move to next evolution (take first branch)
      current = current.evolves_to.length > 0 ? current.evolves_to[0] : null;
    }

    return stages;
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

  private mapToDetail(
    data: PokeAPIPokemonDetail,
    description: string,
    category: string,
    genderRate: number,
    evolutionChain: EvolutionStage[],
  ): Pokemon {
    // Parse moves — flatten version_group_details into individual PokemonMove entries
    const moves: PokemonMove[] = [];
    for (const moveEntry of data.moves) {
      for (const vgd of moveEntry.version_group_details) {
        moves.push({
          name: moveEntry.move.name,
          learnMethod: vgd.move_learn_method.name,
          levelLearnedAt: vgd.level_learned_at,
          versionGroup: vgd.version_group.name,
          machineName: null, // Will be enriched by UI from gameData.machines
        });
      }
    }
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
      description,
      category,
      genderRate,
      evolutionChain,
      moves: moves,
    };
  }
}
