# Contrato del catálogo

Los archivos que `wotafak-social` sube al hosting y la tienda lee (DECISIONS →
D-6 y D-7). Quien exporta es `scripts/social.py` de ese repo (`catalogo_web`); quien lee
es `src/api/catalog.ts`, cuyos esquemas validan cada campo. Un archivo que no
cumple el contrato es un error en la tienda, nunca datos a medias. Las llaves
van en español, como las exporta el agente; el código las pasa a inglés.

## Dónde vive

- La carpeta es `https://img.wotafak23.com/web/`; `VITE_CATALOG_URL` la cambia
  sólo para probar con otra.
- Toda ruta de un archivo es relativa a esa carpeta: `semanas/2026-W51.json`,
  `2026/12/<hash>.webp`.
- Los `.json` llevan CORS abierto y `max-age=300`: un cambio tarda hasta 5
  minutos en verse, y la tienda los da por frescos ese mismo tiempo.
- Las `.webp` se nombran por su contenido y se cachean un año: una foto que
  cambia es otro archivo.

## `catalogo.json`, el índice

| Llave              | En el código     | Qué es                                                           |
| ------------------ | ---------------- | ---------------------------------------------------------------- |
| `version`          | —                | `1`. Otro número es un contrato nuevo y la tienda lo rechaza     |
| `actualizado`      | `updatedAt`      | Cuándo se armó, con su zona (ISO 8601)                           |
| `semanas[]`        | `weeks[]`        | De la más nueva a la más vieja; puede venir vacía                |
| `semanas[].id`     | `id`             | La semana ISO del momento en que se programó: `2026-W51`         |
| `.anio`, `.semana` | `year`, `week`   | El año ISO y el número de semana (1–53)                          |
| `.desde`, `.hasta` | `from`, `to`     | Lunes y domingo, días de calendario `AAAA-MM-DD`, sin zona       |
| `.modelos`         | `count`          | Cuántos modelos trae                                             |
| `.archivo`         | —                | `semanas/<id>.json`                                              |
| `.portada`         | `cover`          | `ref`, `mini` con su `mini_ancho` y `mini_alto`, `modo`, `lados` |
| `carruseles`       | `weekByCarousel` | Carrusel → semana (`"P0040": "2026-W51"`), para abrir una REF    |

## `semanas/<id>.json`, una semana

Lleva `version`, `id`, `anio`, `semana`, `desde` y `hasta` como el índice, y sus
`modelos[]`, de lo programado más reciente a lo más viejo:

| Llave                             | En el código    | Qué es                                                       |
| --------------------------------- | --------------- | ------------------------------------------------------------ |
| `ref`                             | `ref`           | `P0040-02`: el carrusel y la foto. La portada es la `-01`    |
| `carrusel`, `lote`                | `carousel`, —   | `P0040` y `L0012`                                            |
| `llegada`, `programado`           | —               | Cuándo entró la foto (puede ser `null`) y cuándo se programó |
| `img`, `ancho`, `alto`            | `image`         | El WebP grande: hasta 1200 px de lado largo, nunca agrandado |
| `mini`, `mini_ancho`, `mini_alto` | `thumb`         | La miniatura: hasta 600 px de lado largo                     |
| `modo`                            | `mode`          | `mano` (`hand`), `recorte` (`cutout`) o `completa` (`full`)  |
| `lados`                           | `edges`         | Por dónde sale el brazo: `abajo`, `izquierda`, `derecha`     |
| `marca`, `tipo`                   | `brand`, `type` | Hoy siempre `null`: los llenará una clasificación aparte     |

- **`mano`:** el recorte llega hasta el borde por donde sale el brazo. La
  tarjeta lo pega a ese borde.
- **`recorte`:** el tenis suelto, con transparencia. Va centrado y con aire.
- **`completa`:** la foto entera, con su fondo, porque no hubo recorte. Llena
  el cuadro.

## Qué entra y qué sale

- **Entra:** cada foto de un carrusel programado.
- **Nunca entra:** una foto apartada por tallas o precio escritos.
- **Cancelar sale:** cancelar un carrusel lo saca entero, aunque se cancele en
  una sola red.
- **Ocultar sale:** `catalogo ocultar <REF|P|L>` quita una foto, un carrusel o
  un lote ya publicados.
- **La URL sigue viva:** la imagen de lo que sale todavía responde en su URL.
- **La foto que falla:** si no se pudo convertir, no entra, y el resto del lote
  sí.
- **Lo que la tienda muestra:** de cada modelo, en la rejilla, sólo la foto y
  la REF (la tabla de la tarjeta está en `DESIGN.md`).
