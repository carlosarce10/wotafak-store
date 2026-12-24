import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ContactPage } from './ContactPage';

it.each([
  ['Escribir por WhatsApp', /^https:\/\/wa\.me\/525540788512\?text=Hola/],
  ['Unirme al grupo', /^https:\/\/chat\.whatsapp\.com\/Hs8jfFBtxyCJQngfhdA77N$/],
  ['Abrir Instagram', /^https:\/\/www\.instagram\.com\/wotafak23\/$/],
  ['Abrir Facebook', /^https:\/\/www\.facebook\.com\/profile\.php\?id=100065211352363$/],
])('«%s» lleva a la cuenta de la tienda', (name, url) => {
  render(<ContactPage />);
  expect(screen.getByRole('link', { name })).toHaveAttribute('href', expect.stringMatching(url));
});
