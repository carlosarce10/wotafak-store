# Decisiones

Lo decidido en este proyecto, con su porqué. Una decisión no se vuelve a
discutir sin una entrada nueva que la reemplace; el código y las rules citan su
ID. Formato en `.claude/rules/docs.md`.

## D-1 · Adoptar el estándar frontend-standards

- **Fecha:** 2026-12-22
- **Decisión:** el proyecto sigue el plugin `frontend-standards` 0.2.4 con los
  conjuntos `common`, `ux`, `bemit`, `typescript`, `react` y `react-forms`,
  desde el primer commit. El estilo de Prettier (comillas simples, punto y
  coma, `trailingComma: all`, ancho 100) es el de los demás proyectos
  personales de React y el del plugin.
- **Por qué:** es un proyecto personal nuevo, con el mismo stack que los demás;
  adoptarlo antes de escribir código evita la deuda que en un repo existente se
  paga en una rama aparte.
- **Descartado:** la configuración de oxlint de la plantilla de Vite (dos
  reglas, que el preset ya trae más estrictas); sacar el estilo de Prettier del
  código con `prettier-style.mjs`, porque sólo había la plantilla de Vite.

## D-2 · El rojo de la marca sólo de relleno sobre negro

- **Fecha:** 2026-12-22
- **Decisión:** el rojo es siempre `#B30000`. En el tema oscuro va sólo de
  relleno con texto blanco (acción, lo elegido, el anticipo, el error) y como
  brillo de fondo; nunca como texto, ícono ni contorno sobre negro. Ahí los
  acentos, los enlaces y el foco van en blanco y el error se pinta de relleno.
  Lo elegido lleva, además del relleno, una señal que no es color. En los dos
  temas, la secundaria tonal lleva el texto en tinta normal y la información
  no tiene color propio. En el claro, el rojo también puede ser texto.
- **Por qué:** sobre negro da 2.92:1 y no llega ni al 3:1 de un ícono; blanco
  sobre rojo y rojo sobre blanco dan 7.20:1; el rojo sobre su tonal encima del
  brillo claro, 4.12:1 (`docs/contrast-pairs.json`).
- **Descartado:** aclarar el rojo en oscuro, porque la marca lo quiere siempre
  igual; el rojo más vivo de algunas campañas, que es de esas piezas.

## D-3 · Tema oscuro de referencia y claro, según el sistema

- **Fecha:** 2026-12-22
- **Estado:** reemplazada por D-5, que quita el seguir al sistema.
- **Decisión:** dos temas. El oscuro sale del ambiente «noche» de los
  carruseles (negro, brillo rojo desde abajo y grano) y es el de referencia; el
  claro, del ambiente «estudio» (blanco que baja al gris de la marca). La página
  sigue la preferencia del sistema con `light-dark()`.
- **Por qué:** la marca es negra y los carruseles ya usan «noche»; «estudio»
  existe en las mismas plantillas, así que el claro no inventa otra marca.
- **Descartado:** sólo oscuro; un selector de tema en la página, que puede
  llegar después si hace falta.

## D-4 · Las fuentes de los carruseles, servidas desde el sitio

- **Fecha:** 2026-12-22
- **Decisión:** Anton, Montserrat (variable, con itálica), Space Mono y
  Permanent Marker, desde los paquetes de Fontsource (OFL y Apache). El
  navegador descarga cada una cuando la usa y sólo los caracteres que necesita.
- **Por qué:** quien llega desde Instagram reconoce la misma marca, y servirlas
  desde el sitio no le pide nada a Google.
- **Descartado:** Anton con Inter, que pierde la continuidad con los
  carruseles; Archivo, que cambia el titular de la marca.

## D-5 · Oscuro por defecto, con selector para el claro

- **Fecha:** 2026-12-22
- **Decisión:** la página abre siempre en el tema oscuro, aunque el sistema
  esté en claro. El claro se elige con el control «Tema» del pie
  (Oscuro / Claro), que pone `data-theme="light"` en `<html>` y lo guarda en
  `localStorage` (`wotafak23:theme`). Un script en `index.html` lo aplica antes
  del primer pintado. Los tokens no cambian: `light-dark()` sigue a
  `color-scheme`, que es `dark` salvo con `data-theme="light"`. Reemplaza a
  D-3 en cómo se elige el tema; los dos temas siguen siendo los mismos.
- **Por qué:** la marca es negra y quien llega desde los carruseles espera la
  noche; con el teléfono en claro, la tienda no debe abrir en blanco. El claro
  queda para quien lo prefiera, y se recuerda entre visitas.
- **Descartado:** seguir al sistema (D-3); un tercer valor «Sistema» en el
  selector, que vuelve a abrir en blanco con el teléfono en claro; guardar el
  tema en la URL, porque es de la persona y no de la pantalla.
