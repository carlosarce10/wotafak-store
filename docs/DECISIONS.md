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
