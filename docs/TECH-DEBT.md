# Deuda de código

Contadores que sólo pueden bajar. Un cambio no sube ninguno, y quien salda un
punto lo borra aquí en el mismo cambio. Los números se copian de la salida del
comando, nunca se estiman.

## Contadores

| Contador                                          | Hoy | Cómo se mide                                                  |
| ------------------------------------------------- | --- | ------------------------------------------------------------- |
| Errores de tipos                                  | 0   | `npm run typecheck`                                           |
| Errores del linter                                | 0   | `npm run lint`                                                |
| Errores de Stylelint                              | 0   | `npm run lint:styles`                                         |
| Archivos sin formato                              | 0   | `npm run format:check`                                        |
| Código muerto: archivos, exports y dependencias   | 2   | `npm run lint:dead`                                           |
| Excepciones `*-disable` del linter y de Stylelint | 0   | `grep -rE "(eslint\|oxlint\|stylelint)-disable" src \| wc -l` |

## Puntos abiertos

- `react-hook-form` y `@hookform/resolvers` están instalados y sin uso hasta
  el primer formulario. Con él, `lint:dead` llega a 0 y entra en
  `npm run verify`.

## Evolución

- 2026-12-22: línea base al adoptar `frontend-standards`.
- 2026-12-22: código muerto de 3 a 2: `zod` valida el catálogo (D-6).
