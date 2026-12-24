import { keepPreviousData, queryOptions, skipToken, useQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { getJson, resolveUrl } from './http';

// El catálogo que exporta wotafak-social (D-6): un índice y un archivo por
// semana. El contrato está en docs/catalog-contract.md; las llaves del JSON van
// en español y aquí se pasan a los nombres del código.

const relativePath = z.string().regex(/^(?!\/)(?!.*\.\.)[\w./-]+$/, 'una ruta relativa a web/');
const calendarDay = z.iso.date(); // AAAA-MM-DD, sin zona: nunca se convierte
const instant = z.iso.datetime({ offset: true });
const pixels = z.number().int().positive();
const weekId = z.string().regex(/^\d{4}-W\d{2}$/);
const ref = z.string().regex(/^P\d{4}-\d{2}$/);

const MODES = { mano: 'hand', recorte: 'cutout', completa: 'full' } as const;
const EDGES = { abajo: 'bottom', izquierda: 'left', derecha: 'right' } as const;
const mode = z.enum(['mano', 'recorte', 'completa']).transform((value) => MODES[value]);
const edges = z.array(z.enum(['abajo', 'izquierda', 'derecha']).transform((value) => EDGES[value]));

const image = (path: string, width: number, height: number) => ({
  url: resolveUrl(path),
  width,
  height,
});

const modelSchema = z
  .object({
    ref,
    carrusel: z.string(),
    lote: z.string(),
    llegada: instant.nullable(),
    programado: instant,
    img: relativePath,
    ancho: pixels,
    alto: pixels,
    mini: relativePath,
    mini_ancho: pixels,
    mini_alto: pixels,
    modo: mode,
    lados: edges,
    marca: z.string().nullable(),
    tipo: z.string().nullable(),
  })
  .transform((model) => ({
    ref: model.ref,
    carousel: model.carrusel,
    image: image(model.img, model.ancho, model.alto),
    thumb: image(model.mini, model.mini_ancho, model.mini_alto),
    mode: model.modo,
    edges: model.lados,
    brand: model.marca,
    type: model.tipo,
  }));

const weekFields = {
  id: weekId,
  anio: z.number().int(),
  semana: z.number().int().min(1).max(53),
  desde: calendarDay,
  hasta: calendarDay,
};

const indexSchema = z
  .object({
    version: z.literal(1),
    actualizado: instant,
    semanas: z.array(
      z.object({
        ...weekFields,
        modelos: z.number().int().nonnegative(),
        archivo: relativePath,
        portada: z.object({
          ref,
          mini: relativePath,
          mini_ancho: pixels,
          mini_alto: pixels,
          modo: mode,
          lados: edges,
        }),
      }),
    ),
    carruseles: z.record(z.string(), weekId),
  })
  .transform((index) => ({
    updatedAt: index.actualizado,
    weeks: index.semanas.map((week) => ({
      id: week.id,
      year: week.anio,
      week: week.semana,
      from: week.desde,
      to: week.hasta,
      count: week.modelos,
      cover: {
        ref: week.portada.ref,
        thumb: image(week.portada.mini, week.portada.mini_ancho, week.portada.mini_alto),
        mode: week.portada.modo,
        edges: week.portada.lados,
      },
    })),
    weekByCarousel: index.carruseles,
  }));

/** Una semana como la resume el índice: sus días, cuántos modelos trae y su portada. */
export type CatalogIndexWeek = z.output<typeof indexSchema>['weeks'][number];

const weekSchema = z
  .object({ version: z.literal(1), ...weekFields, modelos: z.array(modelSchema) })
  .transform((week) => ({
    id: week.id,
    year: week.anio,
    week: week.semana,
    from: week.desde,
    to: week.hasta,
    models: week.modelos,
  }));

// Cambia con cada lote que se programa, y el hosting lo cachea 5 minutos.
const STALE_TIME = 5 * 60_000;

const catalogIndexQuery = () =>
  queryOptions({
    queryKey: ['catalog', 'index'],
    queryFn: ({ signal }) => getJson('catalogo.json', indexSchema, signal),
    staleTime: STALE_TIME,
  });

const catalogWeekQuery = (id: string | undefined) =>
  queryOptions({
    queryKey: ['catalog', 'week', id],
    queryFn: id ? ({ signal }) => getJson(`semanas/${id}.json`, weekSchema, signal) : skipToken,
    staleTime: STALE_TIME,
    // Cuando llega una semana nueva, la anterior se queda a la vista hasta
    // que carga, sin volver al esqueleto (states.md).
    placeholderData: keepPreviousData,
  });

export const useCatalogIndex = () => useQuery(catalogIndexQuery());

/** Una semana del catálogo; sin `id` (el índice aún no llega), no pide nada. */
export const useCatalogWeek = (id: string | undefined) => useQuery(catalogWeekQuery(id));
