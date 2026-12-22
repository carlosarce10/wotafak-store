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

## Resueltos

Ninguno.
