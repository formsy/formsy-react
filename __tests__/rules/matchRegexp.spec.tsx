import { validationRules } from '../../src';
import { matchRegexp } from '../../src/validationRules';

describe('matchRegexp', () => {
  it('should pass with an empty string and a missing value', () => {
    expect(validationRules.matchRegexp({}, '', /^a$/)).toEqual(true);
    expect(validationRules.matchRegexp({}, undefined, /^a$/)).toEqual(true);
  });

  it('should fail when the value does not match', () => {
    expect(validationRules.matchRegexp({}, 'b', /^a$/)).toEqual(false);
  });

  it('matchRegexp helper should pass when the value matches', () => {
    expect(matchRegexp({}, 'abc', /^a/)).toEqual(true);
    expect(matchRegexp({}, 123, /^\d+$/)).toEqual(true);
    expect(matchRegexp({}, null, /^a$/)).toEqual(true);
  });

  it('should give the same answer for repeated calls with a global regexp', () => {
    const regexp = /^[a-z]+$/g;
    const results = [1, 2, 3, 4].map(() => validationRules.matchRegexp({}, 'abc', regexp));

    expect(results).toEqual([true, true, true, true]);
  });

  it('should give the same answer for repeated calls with a sticky regexp', () => {
    const regexp = /^[a-z]+$/y;
    const results = [1, 2, 3, 4].map(() => validationRules.matchRegexp({}, 'abc', regexp));

    expect(results).toEqual([true, true, true, true]);
  });
});
