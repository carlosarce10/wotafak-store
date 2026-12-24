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

### 🟡 I-4 · El enlace compartido no lleva foto

- **Dónde:** los metadatos `og:` de `index.html`.
- **Qué pasa:** la vista previa en WhatsApp sale con título y texto, sin imagen.
  `og:image` y `og:url` piden una dirección completa, y la tienda aún no tiene
  dominio.
- **Qué se decidió:** agregarlos al publicarla, con una imagen de 1200 × 630.

### 🟡 I-5 · En oscuro, el esqueleto casi no se ve

- **Dónde:** `src/styles/components/_skeleton.scss`.
- **Qué pasa:** con el catálogo lento, el inicio en oscuro parece vacío: el
  esqueleto va en `--color-surface` (`#0d0d0d`) sobre negro, y el pulso lo baja a
  la mitad. En claro sí se distingue.
- **Qué se decidió:** darle un tono propio que se distinga en los dos temas, en
  un cambio aparte.

## Resueltos

- I-3 · Contacto es una pantalla provisional — 9527b90, 2026-12-23
- I-1 · El QueryClient reintenta cualquier error — 141fb2c, 2026-12-22
