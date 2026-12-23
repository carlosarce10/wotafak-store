import { expect, it } from 'vitest';
import { formatCount, formatPesos } from './numbers';

it.each([
  [0, '0 modelos'],
  [1, '1 modelo'],
  [1204, '1,204 modelos'],
])('formatea %i con su sustantivo', (count, expected) => {
  expect(formatCount(count, 'modelo', 'modelos')).toBe(expected);
});

it('formatea un monto en pesos sin centavos', () => {
  expect(formatPesos(300)).toBe('$300');
});
