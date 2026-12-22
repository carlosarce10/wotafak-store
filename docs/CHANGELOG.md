# Cambios

Una entrada por integración en `main`, la más reciente arriba. Formato en la
`.claude/rules/docs.md`.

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
