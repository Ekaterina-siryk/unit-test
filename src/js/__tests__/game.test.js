import { getHealthStatus, sortCharactersByHealth } from '../game';

describe('getHealthStatus', () => {
  test('should return healthy for health > 50', () => {
    expect(getHealthStatus({ name: 'Маг', health: 90 })).toBe('healthy');
  });

  test('should return wounded for health === 50', () => {
    expect(getHealthStatus({ name: 'Маг', health: 50 })).toBe('wounded');
  });

  test('should return wounded for health between 15 and 50', () => {
    expect(getHealthStatus({ name: 'Маг', health: 30 })).toBe('wounded');
  });

  test('should return wounded for health === 15', () => {
    expect(getHealthStatus({ name: 'Маг', health: 15 })).toBe('wounded');
  });

  test('should return critical for health < 15', () => {
    expect(getHealthStatus({ name: 'Маг', health: 10 })).toBe('critical');
  });
});

describe('sortCharactersByHealth', () => {
  test('should sort characters by health in descending order', () => {
    const input = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];

    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];

    const result = sortCharactersByHealth(input);

    expect(result).toEqual(expected);
  });

  test('should not be the same array reference (immutability check)', () => {
    const input = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
    ];
    const result = sortCharactersByHealth(input);
    
    expect(result).not.toBe(input);
  });
});
