---
name: Wotafak23 Boutique
description: Hype streetwear de noche — negro, brillo rojo desde abajo y grano; titulares gigantes en Anton con el producto delante
source: src/styles/settings/_tokens.scss
colors:
  light:
    primary: '#B30000'
    on-primary: '#FFFFFF'
    background: '#FFFFFF'
    surface: '#F2F2F2'
    on-surface: '#000000'
    glow: '#D9D9D9'
    success: '#166536'
    warning: '#7A4900'
    error: '#B30000'
    info: on-surface
  dark:
    primary: '#B30000'
    on-primary: '#FFFFFF'
    background: '#000000'
    surface: '#0D0D0D'
    on-surface: '#FFFFFF'
    glow: '#B30000 al 45 %'
    success: '#34C67A'
    warning: '#F2B84B'
    error: '#B30000'
    info: on-surface
roles:
  action: primary
  structure: background
  highlight: primary
neutrals:
  text: 0.87
  medium: 0.7
  muted: 0.6
  disabled: 0.38
  border: 0.12
  subtle: 0.05
typography:
  display: Anton
  body: Montserrat
  mono: Space Mono
  accent: Permanent Marker
  scale:
    xs: 12px
    sm: 14px
    base: 16px
    lg: 18px
    xl: 22px
    2xl: 28px
    3xl: 40px
    display: 56–144px
radius:
  sm: 6px
  md: 12px
  lg: 20px
  pill: 999px
shadow: none
motion:
  fast: 120ms
  exit: 140ms
  base: 180ms
  surface: 240ms
  loop: 1200ms
---

# Piel · Wotafak23 Boutique

La de las publicaciones de Wotafak23 en Instagram y Facebook, llevada a la web:
los cuatro colores del logo (negro, blanco, el rojo `#B30000` y el gris
`#D9D9D9`), el ambiente «noche» de los carruseles y sus fuentes. La página abre
en oscuro; el tema claro, que sale de su ambiente «estudio» (blanco que baja al
gris de la marca, con el mismo rojo), se elige con el control «Tema» del pie
(D-5). Los valores de arriba los copia el archivo de tokens; si no cuadran, manda
el archivo de tokens y este documento se corrige.

## Roles

| Rol               | Token o clase                                         | Uso                                                                                |
| ----------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Acción principal  | `--color-primary` con `--color-on-primary`            | Relleno rojo con texto blanco: «Pedir por WhatsApp»                                |
| Acción secundaria | `--color-primary-tonal` con `--color-text`            | Junto a la principal, con el texto en tinta normal (D-2)                           |
| Estructura        | `--color-structure` y `--color-border`                | Encabezado y menú, separados por un borde                                          |
| Cifra destacada   | `--color-highlight` con `--color-on-highlight`        | El anticipo («Aparta con $300»), en la barra de aviso y en ningún otro sitio (D-8) |
| Estado            | `--color-success`, `--color-warning`, `--color-error` | Sólo estado, siempre con icono o texto                                             |
| Información       | `--color-info` (la tinta normal)                      | Con su icono; no tiene color propio                                                |
| Enlace            | `--color-link`                                        | Rojo en claro y blanco en oscuro, siempre subrayado                                |

## Marca

- **El rojo es siempre `#B30000`.** El más vivo de algunas campañas (Buen Fin,
  vacantes) no entra en la web.
- **Logo:** PNG con fondo transparente (`logo.png` del material de la marca;
  `logo-wtf.png` trae fondo blanco). Al centro del encabezado (D-8), sin
  deformarse y nunca sobre el rojo. La web usa el círculo recortado en WebP
  (`src/app/logo.webp`).
- **El patrón de «23» girados** es un recurso propio: va en franjas o fondos,
  nunca detrás de texto que se tenga que leer ni encima del producto.
- **Nada va encima del producto:** ni texto, ni logo, ni pastillas, ni el
  grano. Detrás sí, como el titular gigante de la portada.
- **Íconos de redes:** los de Simple Icons, en el color del texto.

## Tipografía

Las de los carruseles, servidas desde el sitio con Fontsource (D-4):

- **Anton** para los titulares, en mayúsculas con `text-transform`; el titular
  gigante usa `--font-size-display`.
- **Montserrat** para todo lo demás, desde 500; la itálica, para remates.
- **Space Mono** Bold para la REF de cada modelo, siempre en `<data value>`.
- **El nombre de la tienda** junto al logo, en `<b>`: es Anton sin ser un título.
- **Permanent Marker** sólo para un acento de brocha («Semana 52»), nunca para
  texto que haya que leer.

## Composición

El acomodo sale del lienzo «Wotafak23 — Drop Semanal»; qué cambia al pasarlo a
la tienda y por qué está en D-8.

- **Barra de aviso** arriba de todo, en rojo y en versalitas de 12 px: el
  anticipo y cuándo llega lo que se pide.
- **Encabezado** en un renglón: la navegación, el logo con el nombre al centro y
  «Pedir por WhatsApp». Hasta `lg` (72 em) la navegación es un menú que se
  despliega debajo, de lado a lado, y el WhatsApp queda en su icono.
- **Pie** en columnas (Soporte, Más información, Comunidad y Entérate primero),
  transparente para que se vea el brillo de abajo; al final, el logo, la línea
  legal y el selector de tema.
- **Ancho:** el contenido llena la pantalla hasta 160rem (`--page-max-width`), con
  16 px a cada lado en el teléfono y hasta 64 px en un monitor (`--page-gutter`).
- **Rejillas de foto** con 2 px de separación y el pie debajo de cada foto.

## Componentes de la casa

| Rol                  | Componente en este proyecto |
| -------------------- | --------------------------- |
| Encabezado de página | `PageHeader`                |
| Barra de la pantalla | `PageToolbar`               |
| Bloque de contenido  | `SectionCard`               |
| Panel de detalle     | `DetailPanel`               |
| Vacío o error        | `EmptyState`                |
| Confirmación         | `ConfirmDialog`             |

Sin campos de fecha: la tienda no pide fechas.

## Tarjeta de modelo

Lo que enseña cada modelo en una rejilla, con sus niveles (`cards.md`). La
tarjeta entera es un solo enlace, sin botones dentro (N4): abre WhatsApp con la
REF ya escrita y se lee en voz alta «Pedir P0040-02 por WhatsApp».

| Campo                   | Nivel  | Cómo se ve                                                                                                                                                                    |
| ----------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Foto                    | N1     | Cuadrada sobre `--color-surface`, con `--radius-md`. La mano, pegada al borde por donde sale el brazo; el tenis suelto, centrado y con aire; la foto completa llena el cuadro |
| REF                     | N1     | Debajo de la foto, en Space Mono. Nada va encima del producto                                                                                                                 |
| Tipo y marca            | Oculto | Hoy vienen vacíos; como N2 dirían «Sin datos» en cada tarjeta                                                                                                                 |
| Carrusel, lote y fechas | Oculto | Datos internos: el carrusel ya va en la REF y la semana la dice el título de la sección                                                                                       |
| Modo, lados y medidas   | Oculto | No se ven: acomodan la foto y reservan su lugar                                                                                                                               |

La rejilla deja 2 px entre fotos (`--space-hairline`): dos columnas desde
360 px y hasta nueve. Mientras carga, el esqueleto repite la foto y la REF.

## Tarjeta de drop

Lo que enseña cada semana en «Drops anteriores», en la misma rejilla que los
modelos. La tarjeta entera es un enlace a los modelos de esa semana (N4).

| Campo                     | Nivel  | Cómo se ve                                                         |
| ------------------------- | ------ | ------------------------------------------------------------------ |
| Portada                   | N1     | Cuadrada y acomodada como la foto de un modelo; nada va encima     |
| Semana                    | N1     | «Semana 50», en Anton, debajo de la portada                        |
| Días                      | N2     | «7–13 de dic»                                                      |
| Cuántos modelos           | N3     | «105 modelos», en `--color-text-medium`                            |
| REF de la portada         | Oculto | Se ve al abrir el drop; aquí parecería que la tarjeta es un modelo |
| Año, modo, lados, medidas | Oculto | Datos internos: acomodan la portada o van en la dirección          |

## Contraste

Comprobado con `contrast.mjs` (skill `/frontend-standards:skin`) el
2026-12-22: 52 de 52 pares llegan a AA en los dos temas, incluidos el texto,
el anillo de foco y la secundaria tonal sobre el punto más fuerte del brillo. Los pares están en
`docs/contrast-pairs.json`. El rojo como texto, ícono o contorno sobre negro da
2.92:1, y el rojo sobre su tonal encima del brillo claro, 4.12:1: no se usan
(D-2).

## Diferencias deliberadas

| Aquí                                                               | Lo que dirían las rules de `frontend-standards` | Por qué (ID en `docs/DECISIONS.md`) |
| ------------------------------------------------------------------ | ----------------------------------------------- | ----------------------------------- |
| Lo elegido lleva relleno rojo y, además, una señal que no es color | La acción marca lo elegido                      | D-2                                 |
| La secundaria tonal lleva el texto en tinta normal                 | La secundaria es tonal en su color              | D-2                                 |
| La información no tiene color propio: tinta normal e icono         | Cada estado tiene su color                      | D-2                                 |
| En oscuro, el error va de relleno, con el icono en blanco          | Un aviso largo lleva el color en el icono       | D-2                                 |
| El encabezado de página va sin icono, como la navegación           | El mismo icono que en el menú (`pages.md`)      | D-8                                 |
