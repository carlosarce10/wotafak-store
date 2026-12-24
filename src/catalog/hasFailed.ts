interface QueryState {
  isError: boolean;
  isPending: boolean;
  isFetching: boolean;
  errorUpdateCount: number;
}

/**
 * Si una consulta falló, también mientras se reintenta. Sin datos, volver a
 * pedir la regresa a «pendiente»: el aviso se queda con el botón ocupado, en
 * vez del esqueleto, para que el foco no se pierda.
 */
export function hasFailed(query: QueryState): boolean {
  return query.isError || (query.isPending && query.isFetching && query.errorUpdateCount > 0);
}
