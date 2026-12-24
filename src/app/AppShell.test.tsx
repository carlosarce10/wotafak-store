import { act, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { SHOP } from '@/lib/shop';
import { renderWithQuery } from '@/test/renderWithQuery';
import { createRoutes } from './router';

/** Monta la tienda con sus rutas de verdad en `path` y espera a su pantalla. */
async function openStore(path = '/') {
  const user = userEvent.setup();
  const router = createMemoryRouter(createRoutes(), { initialEntries: [path] });
  renderWithQuery(<RouterProvider router={router} />);
  await screen.findByRole('heading', { level: 1 });
  return { user, router };
}

const mainNav = () => within(screen.getByRole('navigation', { name: 'Principal' }));
const footer = () => within(screen.getByRole('contentinfo'));
const menuButton = () => screen.getByRole('button', { name: 'Menú' });

describe('enlaces', () => {
  it.each([
    ['Nuevo drop', 'Nuevo drop'],
    ['Drops', 'Drops anteriores'],
    ['Cómo apartar', 'Cómo apartar'],
    ['Contacto', 'Contacto'],
  ])('«%s» del menú abre su pantalla y queda como la actual', async (label, title) => {
    const { user } = await openStore('/no-existe');
    await user.click(mainNav().getByRole('link', { name: label }));

    expect(await screen.findByRole('heading', { level: 1, name: title })).toBeVisible();
    expect(mainNav().getByRole('link', { current: 'page' })).toHaveTextContent(label);
    expect(document.title).toBe(`${title} · Wotafak23 Boutique`);
  });

  it.each(['Drops anteriores', 'Cómo apartar', 'Contacto'])(
    '«%s» del pie abre su pantalla',
    async (label) => {
      const { user } = await openStore();
      await user.click(footer().getByRole('link', { name: label }));
      expect(await screen.findByRole('heading', { level: 1, name: label })).toBeVisible();
    },
  );

  it.each([
    ['Instagram', SHOP.instagram.url],
    ['Facebook', SHOP.facebook.url],
  ])('«%s» del pie abre la página de la tienda', async (label, url) => {
    await openStore();
    expect(footer().getByRole('link', { name: label })).toHaveAttribute('href', url);
  });

  it.each([
    ['Estado de mi apartado', 'mi apartado'],
    ['Entregas', 'la entrega'],
    ['Cambios y devoluciones', 'cambios y devoluciones'],
  ])('«%s» del pie abre WhatsApp con su pregunta escrita', async (label, question) => {
    await openStore();
    const link = footer().getByRole('link', { name: label });
    const url = new URL(link.getAttribute('href') ?? '');
    expect(url.origin + url.pathname).toBe(`https://wa.me/${SHOP.whatsapp.phone}`);
    expect(url.searchParams.get('text')).toContain(question);
  });

  it('una dirección desconocida conserva el marco y ofrece volver al inicio', async () => {
    const { user } = await openStore('/no-existe');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Esta página no existe');
    expect(screen.getByRole('link', { name: 'Pedir por WhatsApp' })).toBeVisible();

    await user.click(screen.getByRole('link', { name: 'Ir al inicio' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Nuevo drop' })).toBeVisible();
  });
});

// El ancho en el que hay menú y no fila lo pone el CSS, que jsdom no aplica:
// aquí se prueba el botón, y los anchos se miran en un navegador.
describe('menú', () => {
  it('se abre y se cierra con su botón', async () => {
    const { user } = await openStore('/contacto');
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    await user.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'true');
    await user.click(menuButton());
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('Esc lo cierra y devuelve el foco al botón', async () => {
    const { user } = await openStore('/contacto');
    await user.click(menuButton());
    await user.tab();
    expect(mainNav().getByRole('link', { name: 'Nuevo drop' })).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveFocus();
  });

  it('se cierra al tocar fuera', async () => {
    const { user } = await openStore('/contacto');
    await user.click(menuButton());
    // El aviso no recibe el foco: sólo el toque puede cerrarlo.
    await user.click(screen.getByText(/^Aparta con \$300/));
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('se cierra cuando el foco sale con Tab', async () => {
    const { user } = await openStore('/contacto');
    await user.click(menuButton());
    mainNav().getByRole('link', { name: 'Contacto' }).focus();
    await user.tab();
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('elegir una pantalla lo cierra sin perder el foco', async () => {
    const { user } = await openStore('/contacto');
    await user.click(menuButton());
    await user.click(mainNav().getByRole('link', { name: 'Drops' }));
    await screen.findByRole('heading', { level: 1, name: 'Drops anteriores' });
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton()).toHaveFocus();
  });

  it('volver con Atrás lo cierra', async () => {
    const { user, router } = await openStore('/contacto');
    await user.click(mainNav().getByRole('link', { name: 'Drops' }));
    await screen.findByRole('heading', { level: 1, name: 'Drops anteriores' });
    await user.click(menuButton());
    await act(() => router.navigate(-1));
    await screen.findByRole('heading', { level: 1, name: 'Contacto' });
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });

  it('no se reabre al volver a la pantalla donde se abrió', async () => {
    const { user, router } = await openStore('/contacto');
    await user.click(menuButton());
    await user.click(mainNav().getByRole('link', { name: 'Drops' }));
    await screen.findByRole('heading', { level: 1, name: 'Drops anteriores' });
    await act(() => router.navigate(-1));
    await screen.findByRole('heading', { level: 1, name: 'Contacto' });
    expect(menuButton()).toHaveAttribute('aria-expanded', 'false');
  });
});
