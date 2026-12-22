import { describe, expect, it } from 'vitest';
import { formatDayRange } from './dates';

// Los espacios y el guion de Intl cambian con la versión de ICU: no se afirman.
const plain = (text: string) => text.replace(/\s+/g, ' ');

describe('formatDayRange', () => {
  it('no corre los días en una zona al oeste de UTC', () => {
    expect(plain(formatDayRange('2026-12-14', '2026-12-20'))).toMatch(/^14\s?\W\s?20 de dic\.?$/);
  });

  it('nombra los dos meses cuando la semana cruza de uno a otro', () => {
    expect(plain(formatDayRange('2026-11-30', '2026-12-06'))).toMatch(
      /^30 de nov\.? \W 6 de dic\.?$/,
    );
  });

  it('rechaza lo que no es un día de calendario', () => {
    expect(() => formatDayRange('2026-12-14T00:00:00Z', '2026-12-20')).toThrow('AAAA-MM-DD');
  });
});
