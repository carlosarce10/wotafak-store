import { expect, it } from 'vitest';
import { formatCount } from './numbers';

it.each([
  [0, '0 modelos'],
  [1, '1 modelo'],
  [1204, '1,204 modelos'],
])('formatea %i con su sustantivo', (count, expected) => {
  expect(formatCount(count, 'modelo', 'modelos')).toBe(expected);
});
