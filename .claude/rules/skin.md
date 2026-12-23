---
# conjunto: project · propia de Wotafak23 Boutique; se cambia aquí
paths:
  - '**/*.{tsx,jsx,scss,css}'
  - 'src/styles/settings/_tokens.scss'
---

# Piel de Wotafak23 Boutique

Cómo se aplican aquí los roles de `color.md`. Los valores viven en
`src/styles/settings/_tokens.scss` y el resumen en `DESIGN.md`.

- **El rojo nunca es texto, ícono ni contorno sobre negro** (2.92:1). En
  oscuro va de relleno con `--color-on-primary`; en claro también puede ser
  texto. Siempre `#B30000`, nunca otro rojo (D-2).
- **Acción principal:** relleno `--color-primary`, texto `--color-on-primary`,
  radio `--radius-pill` y alto mínimo `--target-size`. La secundaria, con
  `--color-primary-tonal` y el texto en `--color-text`, en los dos temas.
- **Lo elegido** (filtro, pestaña): relleno de acción con su `on-*` y, además,
  una señal que no es color (un ✓ o el subrayado), porque el relleno rojo
  contra el negro no llega a 3:1. Nunca sólo el texto o el borde en rojo.
- **Estructura:** encabezado y menú sobre `--color-structure`, separados con
  `--color-border`. El logo, al centro del encabezado (D-8) y nunca sobre el
  rojo. La página actual, en la navegación, va en `--color-text` y subrayada, sin
  relleno; las demás, en `--color-text-medium`.
- **Cifra destacada:** el anticipo, en la barra de aviso (`--color-highlight`),
  que está en todas las pantallas. Ninguna la repite en otra pastilla (D-8).
- **Estado:** `--color-success` y `--color-warning` como texto o icono; el error,
  en oscuro, sólo de relleno con `--color-on-error`. La información, con
  `--color-info` (la tinta normal) y su icono.
- **Neutros:** `--color-text`, `--color-text-medium`, `--color-text-muted`,
  `--color-text-disabled`, `--color-border` y `--color-subtle`. Nunca un gris
  nuevo: el borde de un campo usa `--color-text-muted`.
- **Profundidad:** sin sombra; la profundidad es tonal (`--color-surface`).
- **Radios:** pastillas y botones `--radius-pill`; campos `--radius-sm`;
  tarjetas y fotos `--radius-md`; paneles `--radius-lg`.
- **Tipografía:** titulares en Anton, en mayúsculas con `text-transform`; el de
  la portada con `--font-size-display`. El texto en Montserrat desde 500. La REF
  en Space Mono (`<data>`), el nombre junto al logo en Anton (`<b>`) y Permanent
  Marker sólo de acento. Las familias se aplican en
  `src/styles/elements/_typography.scss`.
- **Fondo:** el brillo y el grano van en la capa fija de `body::before`, por
  debajo de todo. **Nada va encima del producto**: ni texto, ni logo, ni
  pastillas.
- **Íconos de redes:** Simple Icons, en el color del texto.
- **Temas:** oscuro por defecto; `data-theme="light"` en `<html>` pone el claro
  (D-5). Un componente pinta sólo con tokens, nunca según el tema; el único
  que lo lee es `ThemeSwitch`.
- **Excepciones decididas:** D-2 (rojo sobre negro), D-4 (fuentes), D-5 (temas) y
  D-8 (encabezado de página sin icono).
