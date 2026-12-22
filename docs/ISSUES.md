# Issues

Lo encontrado y no arreglado en el cambio en que apareció: bugs, pruebas
intermitentes, dependencias, entorno. Formato en `.claude/rules/docs.md`.

## Abiertos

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

- I-1 · El QueryClient reintenta cualquier error — 141fb2c, 2026-12-22
