# Issues

Lo encontrado y no arreglado en el cambio en que apareció: bugs, pruebas
intermitentes, dependencias, entorno. Formato en `.claude/rules/docs.md`.

## Abiertos

### 🟡 I-1 · El QueryClient reintenta cualquier error

- **Dónde:** `src/app/queryClient.ts`.
- **Qué pasa:** sin cliente HTTP todavía no hay error tipado con su estado, así
  que el `QueryClient` usa el reintento por defecto (tres veces, también un 4xx).
- **Qué se decidió:** al crear el cliente HTTP en `src/api/`, configurar `retry`
  para reintentar sólo la red y los 5xx (`.claude/rules/react-data.md`).
- **Estado:** ya está así: `isRetryable` en `src/api/http.ts` y el `retry` del
  `QueryClient`. En el navegador, un 404 no se reintenta y un 500 se reintenta
  tres veces. Sigue abierto hasta tener la prueba que falla sin el arreglo, que
  espera a Vitest (`docs/TESTING.md`).

### 🟡 I-2 · El hosting sirve el catálogo sin comprimir

- **Dónde:** `hosting/web.htaccess` de `wotafak-social`, en la carpeta `web/`
  del hosting.
- **Qué pasa:** `curl -sI -H 'Accept-Encoding: gzip, br'
https://img.wotafak23.com/web/semanas/2026-W51.json` no trae
  `Content-Encoding`: la semana baja en 46 KB, y con gzip serían 5 KB. Pesa en
  los datos del teléfono.
- **Qué se decidió:** comprimir los `.json` en esa regla (`mod_deflate`), en un
  cambio de `wotafak-social` con su prueba de la sonda, después de comprobar que
  el hosting tiene el módulo.

## Resueltos

Ninguno.
