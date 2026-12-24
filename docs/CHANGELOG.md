# Cambios

Una entrada por integración en `main`, la más reciente arriba. Formato en la
`.claude/rules/docs.md`.

## 2026-12-23 · Contacto (feat/contact-page)

- «Contacto» reúne el WhatsApp de la tienda, el grupo donde se avisa cada drop,
  Instagram y Facebook, cada uno con su botón.
- Ya no queda ninguna pantalla provisional (I-3).

## 2026-12-23 · Cómo apartar (feat/how-to-order)

- «Cómo apartar» explica en tres pasos cómo pedir un modelo, con cuánto se
  aparta y que se abona a su ritmo, en máximo 4 semanas (D-10).
- Falta una sola pantalla para publicar: Contacto (I-3).

## 2026-12-23 · Drops anteriores (feat/past-drops)

- «Drops anteriores» lista cada semana que ya pasó, con su portada, sus días y
  cuántos modelos trae; al tocarla se abren sus modelos (D-9).
- Cada drop tiene su propia dirección, que se puede mandar por WhatsApp.
- El pie enlaza la página de Facebook. Faltan dos pantallas: Cómo apartar y
  Contacto (I-3).

## 2026-12-23 · La página llena la pantalla (feat/wide-container)

- En un monitor, el encabezado, los modelos y el pie ocupan casi todo el ancho,
  hasta 2560 px, en vez de quedarse en 1152 px. En el teléfono no cambia nada.
- El ancho de más suma modelos por fila, hasta nueve, y las fotos conservan un
  tamaño parecido.

## 2026-12-23 · El marco de la tienda (feat/app-shell)

- Toda pantalla lleva la barra del anticipo, el encabezado con menú, logo y
  «Pedir por WhatsApp», y un pie con soporte, redes y el grupo (D-8).
- En el teléfono la navegación es un menú; se maneja con teclado y hay un atajo
  para saltar al contenido.
- El logo de la tienda es el icono de la pestaña, y cada pantalla pone su título.
- Drops anteriores, Cómo apartar y Contacto abren una página provisional (I-3).

## 2026-12-22 · Primeras pruebas automáticas (test/vitest-setup)

- Vitest, Testing Library y MSW: 22 pruebas del catálogo, el inicio y los
  formateadores, dentro de `npm run verify`. Cierran I-1.
- El pre-commit corre las pruebas relacionadas con lo que entra.
- `docs/TESTING.md` queda con su diagnóstico y la forma elegida: trofeo.

## 2026-12-22 · El inicio enseña el drop de la semana (feat/catalog-data)

- Quien entra ve los modelos de la semana más reciente, lo último primero, y
  cada foto abre WhatsApp con su REF ya escrita.
- Los datos salen del catálogo que exporta `wotafak-social`, sin backend (D-6),
  con todo el historial en un archivo por semana (D-7).
- La rejilla tiene esqueleto, vacío y error con reintento. Sólo se reintentan
  la red y los 5xx (I-1, abierto hasta tener su prueba).
