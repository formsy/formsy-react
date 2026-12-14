import React from 'react';

import { validationRules } from '../../src';
import ValidationForm, { getValidState } from '../../__test_utils__/getValidState';

describe('isFloat', () => {
  it('should pass with a default value', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" />)).toEqual(true);
  });

  it('should pass with an empty string', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value="" />)).toEqual(true);
  });

  it('should fail with a string', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value="abc" />)).toEqual(false);
  });

  it('should pass with a number as string', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value="+42" />)).toEqual(true);
  });

  it('should fail string with digits', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value="42 is an answer" />)).toEqual(false);
  });

  it('should pass with an int', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value={42} />)).toEqual(true);
  });

  it('should pass with a float', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value={Math.PI} />)).toEqual(true);
  });

  it('should pass with a float in science notation', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value="-1e3" />)).toEqual(true);
  });

  it('should pass with undefined', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value={undefined} />)).toEqual(true);
  });

  it('should pass with null', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value={null} />)).toEqual(true);
  });

  it('should pass with a zero', async () => {
    expect(await getValidState(<ValidationForm validations="isFloat" value={0} />)).toEqual(true);
  });

  it.each(['.', 'e5', '.e5', 'E-3', '-', '+'])('should fail with %p, which has no digits', (value) => {
    expect(validationRules.isFloat({}, value)).toEqual(false);
  });

  it.each(['.5', '-.5', '+.5', '42.', '-1.5e-3', '.5e3'])('should pass with %p', (value) => {
    expect(validationRules.isFloat({}, value)).toEqual(true);
  });
});
