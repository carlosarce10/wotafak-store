// Los archivos del catálogo tal como los publica wotafak-social, con las
// llaves en español (docs/catalog-contract.md).

export const WEEK_50 = {
  id: '2026-W50',
  anio: 2026,
  semana: 50,
  desde: '2026-12-07',
  hasta: '2026-12-13',
};

export const WEEK_51 = {
  id: '2026-W51',
  anio: 2026,
  semana: 51,
  desde: '2026-12-14',
  hasta: '2026-12-20',
};

export const WEEK_52 = {
  id: '2026-W52',
  anio: 2026,
  semana: 52,
  desde: '2026-12-21',
  hasta: '2026-12-27',
};

export function buildModel(overrides: Record<string, unknown> = {}) {
  return {
    ref: 'P0040-01',
    carrusel: 'P0040',
    lote: 'L0011',
    llegada: '2026-12-15T10:00:00-06:00',
    programado: '2026-12-16T12:00:00-06:00',
    img: '2026/12/aaaa.webp',
    ancho: 900,
    alto: 1200,
    mini: '2026/12/bbbb.webp',
    mini_ancho: 450,
    mini_alto: 600,
    modo: 'mano',
    lados: ['abajo'],
    marca: null,
    tipo: null,
    ...overrides,
  };
}

export function buildWeek(overrides: Record<string, unknown> = {}) {
  return {
    version: 1,
    ...WEEK_51,
    modelos: [buildModel(), buildModel({ ref: 'P0040-02' })],
    ...overrides,
  };
}

export function buildIndexWeek(week: typeof WEEK_51 = WEEK_51) {
  return {
    ...week,
    modelos: 2,
    archivo: `semanas/${week.id}.json`,
    portada: {
      ref: 'P0040-01',
      mini: '2026/12/bbbb.webp',
      mini_ancho: 450,
      mini_alto: 600,
      modo: 'mano',
      lados: ['abajo'],
    },
  };
}

export function buildIndex(overrides: Record<string, unknown> = {}) {
  return {
    version: 1,
    actualizado: '2026-12-22T12:00:00-06:00',
    semanas: [buildIndexWeek()],
    carruseles: { P0040: WEEK_51.id },
    ...overrides,
  };
}
