import { act, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  buildIndex,
  buildIndexWeek,
  buildModel,
  buildWeek,
  WEEK_50,
  WEEK_51,
  WEEK_52,
} from '@/test/catalogFactory';
import { deferred } from '@/test/deferred';
import { renderWithQuery } from '@/test/renderWithQuery';
import { INDEX_URL, server, WEEK_URL } from '@/test/server';
import { DropPage } from './DropPage';
import { DropsPage } from './DropsPage';

function openDrops(path = '/drops') {
  const router = createMemoryRouter(
    [
      { path: '/drops', Component: DropsPage },
      { path: '/drops/:weekId', Component: DropPage },
    ],
    { initialEntries: [path] },
  );
  renderWithQuery(<RouterProvider router={router} />);
  return router;
}

const WEEKS = {
  '2026-W52.json': buildWeek(WEEK_52),
  '2026-W51.json': buildWeek({ ...WEEK_51, modelos: [buildModel({ ref: 'P0040-01' })] }),
  '2026-W50.json': buildWeek({ ...WEEK_50, modelos: [buildModel({ ref: 'P0033-01' })] }),
};
const weekFile = (file: unknown) => HttpResponse.json(WEEKS[file as keyof typeof WEEKS] ?? null);

beforeEach(() => {
  server.use(
    http.get(INDEX_URL, () =>
      HttpResponse.json(buildIndex({ semanas: [WEEK_52, WEEK_51, WEEK_50].map(buildIndexWeek) })),
    ),
    http.get(WEEK_URL, ({ params }) => weekFile(params.file)),
  );
});

describe('lista de drops', () => {
  it('enseña los que ya pasaron, del más nuevo al primero, sin el nuevo drop', async () => {
    openDrops();
    await screen.findByRole('link', { name: /Semana 51/ });
    const titles = screen.getAllByRole('heading', { level: 2 }).map((title) => title.textContent);
    expect(titles).toEqual(['Semana 51', 'Semana 50']);
    expect(screen.getByRole('link', { name: /Semana 50/ })).toHaveTextContent('2 modelos');
  });

  it('un drop abre sus modelos y deja volver a la lista', async () => {
    const user = userEvent.setup();
    openDrops();
    await user.click(await screen.findByRole('link', { name: /Semana 50/ }));
    expect(await screen.findByRole('link', { name: 'Pedir P0033-01 por WhatsApp' })).toBeVisible();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Semana 50');

    await user.click(screen.getByRole('link', { name: 'Ver drops anteriores' }));
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Drops anteriores');
  });

  it('dice que aún no hay anteriores cuando sólo existe el nuevo drop', async () => {
    server.use(http.get(INDEX_URL, () => HttpResponse.json(buildIndex())));
    openDrops();
    expect(
      await screen.findByRole('heading', { name: 'Aún no hay drops anteriores' }),
    ).toBeVisible();
  });

  it('si falla, avisa y carga al reintentar', async () => {
    const user = userEvent.setup();
    server.use(http.get(INDEX_URL, () => new HttpResponse(null, { status: 404 }), { once: true }));
    openDrops();
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar los drops');
    await user.click(screen.getByRole('button', { name: 'Volver a cargar' }));
    expect(await screen.findByRole('link', { name: /Semana 51/ })).toBeVisible();
  });
});

describe('un drop', () => {
  it.each(['/drops/2026-W07', '/drops/..%2Fotro'])(
    'en %s dice que no existe, no que falló',
    async (path) => {
      openDrops(path);
      expect(
        await screen.findByRole('heading', { name: 'No encontramos este drop' }),
      ).toBeVisible();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    },
  );

  it('al pasar a otra semana no deja los modelos de la anterior', async () => {
    const router = openDrops('/drops/2026-W51');
    await screen.findByRole('link', { name: 'Pedir P0040-01 por WhatsApp' });

    const release = deferred();
    server.use(
      http.get(WEEK_URL, async ({ params }) => {
        await release.promise;
        return weekFile(params.file);
      }),
    );
    await act(() => router.navigate('/drops/2026-W50'));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Semana 50');
    expect(screen.queryByRole('link', { name: /P0040-01/ })).not.toBeInTheDocument();

    release.resolve();
    expect(await screen.findByRole('link', { name: 'Pedir P0033-01 por WhatsApp' })).toBeVisible();
  });
});
