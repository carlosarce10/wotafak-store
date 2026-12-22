import { http, HttpResponse } from 'msw';
import { afterEach, expect, it } from 'vitest';
import { z } from 'zod';
import { getJson } from '@/api/http';
import { INDEX_URL, server } from '@/test/server';
import { queryClient } from './queryClient';

afterEach(() => queryClient.clear());

/** Pide con el cliente de la app y cuenta los intentos hasta que se rinde. */
async function countAttempts(respond: () => Response) {
  let attempts = 0;
  server.use(
    http.get(INDEX_URL, () => {
      attempts += 1;
      return respond();
    }),
  );
  const request = queryClient.query({
    queryKey: ['retry'],
    queryFn: () => getJson('catalogo.json', z.object({ version: z.number() })),
    retryDelay: 0,
  });
  await expect(request).rejects.toThrow('catalogo.json');
  return attempts;
}

// I-1: sólo se reintenta lo que puede arreglarse solo.
it('reintenta tres veces un error del servidor', async () => {
  expect(await countAttempts(() => new HttpResponse(null, { status: 503 }))).toBe(4);
});

it('reintenta tres veces una falla de red', async () => {
  expect(await countAttempts(() => HttpResponse.error())).toBe(4);
});

it('no reintenta un 404', async () => {
  expect(await countAttempts(() => new HttpResponse(null, { status: 404 }))).toBe(1);
});

it('no reintenta un archivo que no cumple el contrato', async () => {
  expect(await countAttempts(() => HttpResponse.json({ version: 'dos' }))).toBe(1);
});
