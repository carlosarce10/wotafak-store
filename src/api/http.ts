import type { z } from 'zod';

/** Por qué falló una petición: sin respuesta, una respuesta que no es OK o un cuerpo que no cumple el contrato. */
type HttpErrorKind = 'network' | 'status' | 'invalid';

class HttpError extends Error {
  readonly kind: HttpErrorKind;
  /** El estado HTTP, si hubo respuesta. */
  readonly status: number | null;

  constructor(
    kind: HttpErrorKind,
    message: string,
    options: { status?: number | null; cause?: unknown } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = 'HttpError';
    this.kind = kind;
    this.status = options.status ?? null;
  }
}

// La carpeta web/ que exporta wotafak-social (D-6). La variable sólo la cambia
// para probar con otra; sin ella, la pública.
const BASE_URL = (import.meta.env.VITE_CATALOG_URL || 'https://img.wotafak23.com/web').replace(
  /\/+$/,
  '',
);

/** La URL de un archivo del catálogo: los manifiestos dan rutas relativas a web/. */
export function resolveUrl(path: string): string {
  return `${BASE_URL}/${path.replace(/^\/+/, '')}`;
}

/**
 * El único `fetch` de la app: pide un JSON del catálogo y lo valida con su
 * esquema. Lanza `HttpError` si no hay respuesta, si no es OK o si no cumple
 * el contrato; una cancelación sale tal cual, porque no es un error.
 */
export async function getJson<S extends z.ZodType>(
  path: string,
  schema: S,
  signal?: AbortSignal,
): Promise<z.output<S>> {
  let response: Response;
  try {
    response = await fetch(resolveUrl(path), { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new HttpError('network', `Sin respuesta de ${path}`, { cause: error });
  }
  if (!response.ok) {
    throw new HttpError('status', `${path} respondió ${response.status}`, {
      status: response.status,
    });
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch (error) {
    throw new HttpError('invalid', `${path} no es JSON`, { status: response.status, cause: error });
  }
  const result = schema.safeParse(body);
  if (!result.success) {
    throw new HttpError('invalid', `${path} no cumple el contrato del catálogo`, {
      status: response.status,
      cause: result.error,
    });
  }
  return result.data;
}

/** Sólo la red y los 5xx se reintentan: un 4xx o un contrato roto no se arreglan solos (I-1). */
export function isRetryable(error: unknown): boolean {
  return (
    error instanceof HttpError &&
    (error.kind === 'network' || (error.kind === 'status' && (error.status ?? 0) >= 500))
  );
}
