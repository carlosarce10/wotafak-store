import { expect, it } from 'vitest';
import { whatsappLink } from './whatsapp';

it('deja el teléfono en dígitos y conserva el mensaje completo', () => {
  const link = new URL(whatsappLink('+52 55 1234 5678', '¿Tienes la REF P0040-02 & otra?'));

  expect(link.origin + link.pathname).toBe('https://wa.me/525512345678');
  expect(link.searchParams.get('text')).toBe('¿Tienes la REF P0040-02 & otra?');
});
