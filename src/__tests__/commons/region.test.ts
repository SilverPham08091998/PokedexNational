import { REGIONS, Region } from '@domain/entities/Region';

describe('REGIONS', () => {
  it('should_have9Regions', () => {
    expect(REGIONS).toHaveLength(9);
  });

  it('should_startWithKanto', () => {
    expect(REGIONS[0].name).toBe('Kanto');
    expect(REGIONS[0].id).toBe(1);
  });

  it('should_endWithPaldea', () => {
    expect(REGIONS[REGIONS.length - 1].name).toBe('Paldea');
  });

  it('should_haveNonOverlappingRanges', () => {
    for (let i = 0; i < REGIONS.length - 1; i++) {
      expect(REGIONS[i].endId).toBeLessThan(REGIONS[i + 1].startId);
    }
  });

  it('should_haveStartIdLessThanEndId_for_allRegions', () => {
    REGIONS.forEach((r) => {
      expect(r.startId).toBeLessThan(r.endId);
    });
  });

  it('should_haveUniqueIds', () => {
    const ids = REGIONS.map((r) => r.id);
    expect(new Set(ids).size).toBe(REGIONS.length);
  });

  it('should_haveUniqueNames', () => {
    const names = REGIONS.map((r) => r.name);
    expect(new Set(names).size).toBe(REGIONS.length);
  });

  it('should_coverKantoRange_1_to_151', () => {
    const kanto = REGIONS.find((r) => r.name === 'Kanto');
    expect(kanto?.startId).toBe(1);
    expect(kanto?.endId).toBe(151);
  });

  it('should_haveGenerationString_for_allRegions', () => {
    REGIONS.forEach((r) => {
      expect(r.generation).toMatch(/^generation-/);
    });
  });
});
