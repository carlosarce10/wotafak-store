import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { buildIndex, buildIndexWeek, buildModel, buildWeek, WEEK_52 } from '@/test/catalogFactory';
import { deferred } from '@/test/deferred';
import { renderWithQuery } from '@/test/renderWithQuery';
import { INDEX_URL, server, WEEK_URL } from '@/test/server';
import { HomePage } from './HomePage';

const errorTitle = 'No pudimos cargar los modelos';

describe('con modelos', () => {
  it('enseña la primera semana del índice, no la del reloj', async () => {
    renderWithQuery(<HomePage />);
    expect(await screen.findByRole('heading', { name: /^Semana 51/ })).toBeVisible();
    expect(screen.getByText('2 modelos, lo último primero')).toBeVisible();
  });

  it('cada modelo abre WhatsApp con su REF escrita', async () => {
    renderWithQuery(<HomePage />);
    const link = await screen.findByRole('link', { name: 'Pedir P0040-02 por WhatsApp' });
    const url = new URL(link.getAttribute('href') ?? '');
    expect(url.origin).toBe('https://wa.me');
    expect(url.searchParams.get('text')).toContain('P0040-02');
  });

  it('conserva la semana anterior a la vista mientras carga la nueva', async () => {
    const queryClient = renderWithQuery(<HomePage />);
    await screen.findByRole('heading', { name: /^Semana 51/ });

    const release = deferred();
    const requested = deferred();
    server.use(
      http.get(INDEX_URL, () =>
        HttpResponse.json(buildIndex({ semanas: [buildIndexWeek(WEEK_52)] })),
      ),
      http.get(WEEK_URL, async () => {
        requested.resolve();
        await release.promise;
        return HttpResponse.json(buildWeek(WEEK_52));
      }),
    );
    void queryClient.invalidateQueries({ queryKey: ['catalog', 'index'] });
    await requested.promise;
    expect(screen.getByRole('heading', { name: /^Semana 51/ })).toBeVisible();

    release.resolve();
    expect(await screen.findByRole('heading', { name: /^Semana 52/ })).toBeVisible();
  });

  it('conserva los modelos si falla una actualización', async () => {
    const queryClient = renderWithQuery(<HomePage />);
    await screen.findByRole('heading', { name: /^Semana 51/ });

    server.use(http.get(WEEK_URL, () => new HttpResponse(null, { status: 500 })));
    await queryClient.invalidateQueries({ queryKey: ['catalog', 'week'] });
    await waitFor(() =>
      expect(queryClient.getQueryState(['catalog', 'week', '2026-W51'])?.status).toBe('error'),
    );
    expect(screen.getByRole('link', { name: 'Pedir P0040-01 por WhatsApp' })).toBeVisible();
    expect(screen.queryByText(errorTitle)).not.toBeInTheDocument();
  });
});

describe('sin modelos', () => {
  it('dice que aún no hay modelos cuando el índice viene vacío', async () => {
    server.use(http.get(INDEX_URL, () => HttpResponse.json(buildIndex({ semanas: [] }))));
    renderWithQuery(<HomePage />);
    expect(
      await screen.findByRole('heading', { name: 'Aún no hay modelos en la tienda' }),
    ).toBeVisible();
  });
});

describe('con error', () => {
  it.each([
    ['otra versión del contrato', buildWeek({ version: 2 })],
    ['una imagen fuera de su carpeta', buildWeek({ modelos: [buildModel({ img: '../x.webp' })] })],
    ['un modo desconocido', buildWeek({ modelos: [buildModel({ modo: 'otro' })] })],
  ])('rechaza la semana entera si trae %s', async (_, week) => {
    server.use(http.get(WEEK_URL, () => HttpResponse.json(week)));
    renderWithQuery(<HomePage />);
    expect(await screen.findByRole('alert')).toHaveTextContent(errorTitle);
  });

  it('al reintentar deja el botón ocupado y con el foco, y luego carga', async () => {
    const user = userEvent.setup();
    server.use(http.get(WEEK_URL, () => new HttpResponse(null, { status: 404 })));
    renderWithQuery(<HomePage />);
    const retry = await screen.findByRole('button', { name: 'Volver a cargar' });

    const release = deferred();
    server.use(
      http.get(WEEK_URL, async () => {
        await release.promise;
        return HttpResponse.json(buildWeek());
      }),
    );
    await user.click(retry);
    await waitFor(() => expect(retry).toHaveAttribute('aria-busy', 'true'));
    expect(retry).toHaveFocus();

    release.resolve();
    expect(await screen.findByRole('link', { name: 'Pedir P0040-01 por WhatsApp' })).toBeVisible();
  });
});
