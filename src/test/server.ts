import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { buildIndex, buildWeek } from './catalogFactory';

export const INDEX_URL = 'https://catalogo.test/web/catalogo.json';
export const WEEK_URL = 'https://catalogo.test/web/semanas/:file';

/** El camino feliz: un índice con una semana y sus modelos. */
export const server = setupServer(
  http.get(INDEX_URL, () => HttpResponse.json(buildIndex())),
  http.get(WEEK_URL, () => HttpResponse.json(buildWeek())),
);
