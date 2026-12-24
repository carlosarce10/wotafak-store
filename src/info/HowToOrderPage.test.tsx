import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import { HowToOrderPage } from './HowToOrderPage';

it('dice, en orden, cómo pedir, con cuánto se aparta y en cuánto tiempo se liquida', () => {
  render(<HowToOrderPage />, { wrapper: MemoryRouter });
  const [ask, deposit, payoff, ...rest] = screen.getAllByRole('listitem');
  expect(ask).toHaveTextContent('REF por WhatsApp');
  expect(deposit).toHaveTextContent('$300 como mínimo, por transferencia o efectivo');
  expect(payoff).toHaveTextContent('máximo 4 semanas');
  expect(rest).toHaveLength(0);
});
