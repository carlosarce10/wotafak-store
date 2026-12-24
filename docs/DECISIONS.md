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

## D-6 · El catálogo es el que exporta wotafak-social, sin backend

- **Fecha:** 2026-12-22
- **Decisión:** la tienda lee archivos estáticos que el agente `wotafak-social`
  sube a `https://img.wotafak23.com/web/` al programar un lote: un índice de
  semanas, un archivo por semana y las fotos en WebP. El contrato está en
  `docs/catalog-contract.md`, y los esquemas de `src/api/catalog.ts` lo validan:
  un archivo que no lo cumple es un error, nunca datos a medias.
  `VITE_CATALOG_URL` sólo cambia la carpeta para probar con otra. Los datos de
  contacto (WhatsApp, grupo, redes, anticipo, pagos y entrega) se copian en
  `src/lib/shop.ts` desde `tienda` de `config/social.json` de ese repo, y si
  cambian, cambian en los dos.
- **Por qué:** la tienda no vende en línea, así que un catálogo de sólo lectura
  no necesita servidor. El agente ya tiene las fotos, el recorte del tenis y la
  REF de cada pieza, y ya sube al mismo hosting. Los contactos van copiados para
  que el WhatsApp funcione aunque el catálogo no cargue.
- **Descartado:** un backend o una base de datos propios; leer la cola del
  Google Sheet, que es de las publicaciones y no refleja lo que se oculta;
  tomar los contactos del catálogo, porque si no carga no queda a quién
  escribir.

## D-7 · Todo el historial, un archivo por semana ISO y miniatura de 600 px

- **Fecha:** 2026-12-22
- **Decisión:** el catálogo guarda todos los drops desde el primer carrusel.
  Cada semana ISO, la del momento en que se programó el lote, es un archivo, y
  el índice las lista de la más nueva a la más vieja. El inicio muestra la
  primera del índice, no la semana del reloj. Cada foto tiene dos WebP: hasta
  1200 px de lado largo y una miniatura de hasta 600 px, que la tarjeta ofrece
  con `srcset`; ninguna se agranda.
- **Por qué:**
  - **Historial:** Carlos pidió todo el historial.
  - **Un archivo por semana:** el inicio baja sólo lo nuevo; la semana más
    grande pesa 55 KB.
  - **La primera del índice:** el drop de la semana pasada sigue siendo el
    nuevo hasta que llega otro. Con el reloj, el inicio quedaría vacío desde el
    lunes hasta el primer lote programado.
  - **600 px:** a dos columnas, el cuadro de un teléfono de 360 px con densidad
    3 pide unos 490 px reales, y 480 se quedaban cortos. Carlos lo dejó «a lo
    que se vea mejor».
- **Descartado:** un solo archivo con todo el historial, que crece sin fin; la
  semana del reloj; la miniatura de 480 px del plan.

## D-8 · Las vistas parten del lienzo «Drop Semanal», con la piel del proyecto

- **Fecha:** 2026-12-22
- **Decisión:** el acomodo de las pantallas sale del lienzo de Carlos,
  «Wotafak23 — Drop Semanal» (artefacto
  `44661440-3661-4e2a-9d0b-a736466cf129`, `project/Home.dc.html`), y el color,
  la letra y los textos, de `DESIGN.md` y `PRODUCT.md`. De ahí vienen la barra
  de aviso, el encabezado con el logo al centro y el pie en columnas. Lo que
  cambia al pasarlo a la tienda:

  | En el lienzo                              | En la tienda                                                         | Por qué                                                            |
  | ----------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------ |
  | Blanco, `#141414` y Archivo               | Los tokens: oscuro por defecto, Anton y Montserrat                   | D-4 y D-5                                                          |
  | Precio y etiquetas «Agotado» y «Apartado» | Sólo la REF                                                          | `PRODUCT.md`: ni precios ni existencias                            |
  | Buscador, «Mi cuenta» y «Mis apartados»   | «Pedir por WhatsApp»                                                 | Sin cuentas ni carrito; buscar espera a que haya tipo y marca      |
  | Newsletter con correo                     | «Entérate primero», con el botón al grupo de WhatsApp                | Sin backend, y el grupo ya es ese canal                            |
  | Títulos encima de las fotos               | El título va debajo                                                  | `skin.md`: nada encima del producto                                |
  | Letras de 9 a 11 px                       | 12 px como mínimo                                                    | `PRODUCT.md`                                                       |
  | Pensado a 1400 px                         | Teléfono primero, desde 360 px                                       | `PRODUCT.md`                                                       |
  | «Envíos a todo México», «antes de Reyes»  | Lo de `src/lib/shop.ts`                                              | Carlos: no son ciertos, o son de temporada                         |
  | Encabezado de página sin icono            | Igual: la navegación tampoco lleva iconos (`pages.md` pide el mismo) | El lienzo es tipográfico, y un icono por sección no ayuda a elegir |

  El anticipo de $300 va en la barra de aviso, que está en todas las pantallas:
  es su cifra destacada, y ninguna la repite en otra pastilla. En el teléfono la
  navegación es un menú, y el WhatsApp, sólo su icono: a 360 px no caben con el
  logo en un renglón.

- **Por qué:** Carlos pidió partir de su diseño «con el Design del proyecto». El
  lienzo es anterior a `PRODUCT.md` y a la piel, así que donde chocan mandan
  ellos.
- **Descartado:** el logo arriba a la izquierda, como decía la piel; copiar los
  colores y las fuentes del lienzo; un menú que tapa toda la pantalla, que para
  cuatro enlaces pide atrapar el foco sin ganar nada.

## D-9 · Un drop anterior es una página, y el nuevo no sale en la lista

- **Fecha:** 2026-12-23
- **Decisión:** `/drops` lista las semanas del índice menos la primera, que es el
  nuevo drop y vive en el inicio. Cada una abre `/drops/<semana>`
  (`/drops/2026-W50`), con los mismos bloques que el inicio. Una semana que no
  está en el índice dice que no se encontró, sin pedir su archivo. Del lienzo
  viene la sección «Últimos drops», con la portada cuadrada y el título debajo
  (D-8).
- **Por qué:**
  - **Página y no panel:** una semana trae hasta 168 modelos y no cabe en un
    panel (`pages.md`). Además, su enlace se puede mandar por WhatsApp.
  - **Sin el nuevo:** el título dice «anteriores», y el nuevo ya está a un toque.
  - **Cuadrada:** casi todas las portadas son una mano en vertical; en el 3:2 del
    lienzo, el tenis saldría chico.
- **Descartado:** todas las semanas seguidas en una sola página, que pediría
  cientos de fotos.

## D-10 · El apartado se abona a su ritmo, en máximo 4 semanas

- **Fecha:** 2026-12-23
- **Decisión:** después del anticipo, el resto se abona sin montos ni fechas
  fijas, con un máximo de 4 semanas, y se entrega al liquidar. Lo dice «Cómo
  apartar», en tres pasos que vienen del lienzo, y el plazo vive en
  `src/lib/shop.ts`.
- **Por qué:** lo confirmó Carlos. Corrige a D-8, que daba «abonas a tu ritmo»
  por falso.
- **Descartado:** decir qué pasa con el anticipo si alguien cancela o no liquida
  a tiempo: no está definido, y publicarlo sería inventarlo.
