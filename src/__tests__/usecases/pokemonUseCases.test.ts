import { SearchPokemonUseCase } from '@application/usecases/SearchPokemonUseCase';
import { GetPokemonListUseCase } from '@application/usecases/GetPokemonListUseCase';
import { GetPokemonDetailUseCase } from '@application/usecases/GetPokemonDetailUseCase';
import { PokemonRepository } from '@domain/repositories/PokemonRepository';
import { PokemonListItem, Pokemon } from '@domain/entities/Pokemon';

const makeList = (...names: string[]): PokemonListItem[] =>
  names.map((name, i) => ({ id: i + 1, name, imageUrl: '', types: [{ name: 'normal', url: '' }] }));

const mockPokemon: Pokemon = {
  id: 25,
  name: 'pikachu',
  imageUrl: '',
  types: [{ name: 'electric', url: '' }],
  stats: [],
  height: 4,
  weight: 60,
  abilities: [],
  description: '',
  category: '',
  genderRate: 4,
  evolutionChain: [],
  moves: [],
};

// ─── SearchPokemonUseCase ─────────────────────────────────────
describe('SearchPokemonUseCase', () => {
  const mockRepo: PokemonRepository = {
    getPokemonByRange: jest.fn(),
    getPokemonDetail: jest.fn(),
    searchPokemon: jest.fn((query: string, list: PokemonListItem[]) =>
      list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    ),
  };

  const useCase = new SearchPokemonUseCase(mockRepo);

  it('should_returnMatchingPokemon_when_queryMatchesName', () => {
    const list = makeList('bulbasaur', 'charmander', 'squirtle');
    const result = useCase.execute('char', list);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('charmander');
  });

  it('should_returnEmpty_when_noMatch', () => {
    const list = makeList('pikachu', 'raichu');
    expect(useCase.execute('bulba', list)).toHaveLength(0);
  });

  it('should_beCaseInsensitive_when_queryIsUppercase', () => {
    const list = makeList('pikachu');
    expect(useCase.execute('PIKA', list)).toHaveLength(1);
  });

  it('should_returnAll_when_emptyQuery', () => {
    const list = makeList('a', 'b', 'c');
    expect(useCase.execute('', list)).toHaveLength(3);
  });

  it('should_delegateToRepository', () => {
    const list = makeList('pikachu');
    useCase.execute('pika', list);
    expect(mockRepo.searchPokemon).toHaveBeenCalledWith('pika', list);
  });
});

// ─── GetPokemonListUseCase ────────────────────────────────────
describe('GetPokemonListUseCase', () => {
  const mockList = makeList('bulbasaur', 'ivysaur');
  const mockRepo: PokemonRepository = {
    getPokemonByRange: jest.fn().mockResolvedValue(mockList),
    getPokemonDetail: jest.fn(),
    searchPokemon: jest.fn(),
  };

  const useCase = new GetPokemonListUseCase(mockRepo);

  it('should_returnPokemonList_when_validRange', async () => {
    const result = await useCase.execute(1, 151);
    expect(result).toEqual(mockList);
  });

  it('should_delegateToRepository_with_correctArgs', async () => {
    await useCase.execute(1, 151);
    expect(mockRepo.getPokemonByRange).toHaveBeenCalledWith(1, 151);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const failRepo: PokemonRepository = {
      getPokemonByRange: jest.fn().mockRejectedValue(new Error('net err')),
      getPokemonDetail: jest.fn(),
      searchPokemon: jest.fn(),
    };
    await expect(new GetPokemonListUseCase(failRepo).execute(1, 10)).rejects.toThrow('net err');
  });
});

// ─── GetPokemonDetailUseCase ──────────────────────────────────
describe('GetPokemonDetailUseCase', () => {
  const mockRepo: PokemonRepository = {
    getPokemonByRange: jest.fn(),
    getPokemonDetail: jest.fn().mockResolvedValue(mockPokemon),
    searchPokemon: jest.fn(),
  };

  const useCase = new GetPokemonDetailUseCase(mockRepo);

  it('should_returnPokemon_when_validId', async () => {
    const result = await useCase.execute(25);
    expect(result).toEqual(mockPokemon);
  });

  it('should_delegateToRepository_with_correctId', async () => {
    await useCase.execute(25);
    expect(mockRepo.getPokemonDetail).toHaveBeenCalledWith(25);
  });

  it('should_propagateError_when_repositoryThrows', async () => {
    const failRepo: PokemonRepository = {
      getPokemonByRange: jest.fn(),
      getPokemonDetail: jest.fn().mockRejectedValue(new Error('not found')),
      searchPokemon: jest.fn(),
    };
    await expect(new GetPokemonDetailUseCase(failRepo).execute(9999)).rejects.toThrow('not found');
  });
});
