// Mock asset images import before loading pokemonTypes
jest.mock('@assets/images', () => ({ typeImages: {} }));

import {
  TypeColors,
  TypeColorsLight,
  ALL_TYPES,
  capitalizeType,
  formatPokemonId,
  formatPokemonName,
} from '@commons/pokemonTypes';

describe('pokemonTypes commons', () => {
  // ─── TypeColors ──────────────────────────────────────────────
  describe('TypeColors', () => {
    it('should_contain18Types', () => {
      expect(Object.keys(TypeColors)).toHaveLength(18);
    });

    it('should_haveColorForFire', () => {
      expect(TypeColors.fire).toBeTruthy();
    });

    it('should_haveColorForWater', () => {
      expect(TypeColors.water).toBeTruthy();
    });

    it('should_haveHexValues', () => {
      Object.values(TypeColors).forEach((color) => {
        expect(color).toMatch(/^#[0-9A-Fa-f]{6}$/);
      });
    });
  });

  // ─── TypeColorsLight ─────────────────────────────────────────
  describe('TypeColorsLight', () => {
    it('should_contain18Types', () => {
      expect(Object.keys(TypeColorsLight)).toHaveLength(18);
    });

    it('should_matchSameKeysAsTypeColors', () => {
      expect(Object.keys(TypeColorsLight).sort()).toEqual(Object.keys(TypeColors).sort());
    });
  });

  // ─── ALL_TYPES ───────────────────────────────────────────────
  describe('ALL_TYPES', () => {
    it('should_have18Elements', () => {
      expect(ALL_TYPES).toHaveLength(18);
    });

    it('should_containFire', () => {
      expect(ALL_TYPES).toContain('fire');
    });

    it('should_containNormal', () => {
      expect(ALL_TYPES).toContain('normal');
    });
  });

  // ─── capitalizeType ──────────────────────────────────────────
  describe('capitalizeType', () => {
    it('should_capitalizeFirstLetter_when_lowercase', () => {
      expect(capitalizeType('fire')).toBe('Fire');
    });

    it('should_capitalizeFirstLetter_when_alreadyCapital', () => {
      expect(capitalizeType('Fire')).toBe('Fire');
    });

    it('should_returnSingleChar_when_singleChar', () => {
      expect(capitalizeType('f')).toBe('F');
    });

    it('should_returnEmpty_when_emptyString', () => {
      expect(capitalizeType('')).toBe('');
    });
  });

  // ─── formatPokemonId ─────────────────────────────────────────
  describe('formatPokemonId', () => {
    it('should_pad3Zeros_when_id1', () => {
      expect(formatPokemonId(1)).toBe('#001');
    });

    it('should_pad2Zeros_when_id25', () => {
      expect(formatPokemonId(25)).toBe('#025');
    });

    it('should_pad1Zero_when_id151', () => {
      expect(formatPokemonId(151)).toBe('#151');
    });

    it('should_notPad_when_id1000', () => {
      expect(formatPokemonId(1000)).toBe('#1000');
    });
  });

  // ─── formatPokemonName ───────────────────────────────────────
  describe('formatPokemonName', () => {
    it('should_capitalizeFirstLetter_when_simpleName', () => {
      expect(formatPokemonName('pikachu')).toBe('Pikachu');
    });

    it('should_joinWithSpace_when_hyphenatedName', () => {
      expect(formatPokemonName('mr-mime')).toBe('Mr Mime');
    });

    it('should_capitalizeEachPart_when_multiHyphen', () => {
      expect(formatPokemonName('tapu-koko')).toBe('Tapu Koko');
    });

    it('should_returnSingleCapitalized_when_singleWord', () => {
      expect(formatPokemonName('bulbasaur')).toBe('Bulbasaur');
    });
  });
});
