# Estrategia de pruebas — Wotafak23 Boutique

> **Estado:** borrador · **Última revisión:** 2026-12-22 · **Responsable:** Carlos
>
> Este archivo es la fuente de verdad sobre cómo se prueba este proyecto. Lo leen las personas y los agentes de IA antes de escribir, cambiar o borrar pruebas. Si una rule de `.claude/rules/` dice otra cosa, manda este archivo.

---

## 0. Cómo usar este archivo

1. **Llenar el contexto** (sección 2). Lo llena una persona que conoce el proyecto.
2. **Responder el diagnóstico** (sección 3). `/frontend-standards:test-strategy` responde lo que le toca a la IA (Anexo A). Cada pregunta dice quién la responde:
   - 🤖 **IA**: se responde leyendo el código o la configuración, o corriendo comandos. Siempre con evidencia (ruta, comando, salida).
   - 👤 **Humano**: es un juicio de negocio, de equipo o de prioridades. La IA no la responde; solo propone preguntas más concretas para que la persona conteste rápido.
   - 🤝 **Mixta**: la IA trae los datos y una persona decide.
3. **Fijar las decisiones** (sección 4) a partir de las respuestas. Requieren aprobación humana.
4. **Aplicar las reglas** (sección 5) en cada prueba nueva.
5. **Revisar este archivo** cada vez que un bug llegue a producción (P3) o cuando cambie el stack.

---

## 1. Objetivo

Máxima confianza por minuto de CI y por hora de mantenimiento. Toda decisión de pruebas sirve a uno de estos cuatro fines:

| Fin                  | Se nota cuando…                                   |
| -------------------- | ------------------------------------------------- |
| Detectar bugs reales | Bajan los bugs que llegan a producción            |
| Feedback rápido      | El PR se valida en minutos, no en horas           |
| Mantenimiento barato | Un refactor no rompe decenas de pruebas           |
| Sin falsas alarmas   | Nadie vuelve a correr el CI "a ver si ahora pasa" |

---

## 2. Contexto del proyecto `👤`

| Campo                             | Valor                                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| Qué hace el producto (1–2 líneas) | Catálogo del drop semanal; cada modelo se pide por WhatsApp con su REF (`PRODUCT.md`) |
| Usuarios principales              | Quien compra streetwear, desde el teléfono (`PRODUCT.md`)                             |
| Stack frontend                    | React 19, React Router 8, TanStack Query 5, Zod y Vite 8 (`package.json`)             |
| Lenguaje y tipos                  | TypeScript con `strict`                                                               |
| Backend                           | No hay: archivos JSON que exporta `wotafak-social`, del mismo dueño (D-6)             |
| Autenticación                     | No hay                                                                                |
| Ambientes disponibles             | Local; la tienda aún no está publicada                                                |
| CI                                | No hay (sin `.github/`)                                                               |
| Tiempo actual del pipeline de PR  | No hay pipeline                                                                       |
| Pruebas que ya existen            | 22 en 6 archivos, con Vitest, Testing Library y MSW                                   |
| Flujos que no pueden fallar       | Que cargue el drop (P1)                                                               |

---

## 3. Diagnóstico

Cada respuesta usa este formato:

- **Respuesta:** concreta, sin relleno.
- **Evidencia:** ruta de archivo, comando y su salida, ticket o persona que lo confirmó.
- **Certeza:** alta · media · baja, y por qué.

### Riesgo

#### P1 · ¿Qué falla le cuesta más al usuario o al negocio si llega a producción? `👤`

_Optimiza:_ priorizar por riesgo, no por cobertura.

- **Respuesta:** que no cargue el drop. Es lo primero que ve quien entra.
- **Evidencia:** Carlos, 2026-12-22.
- **Certeza:** alta.

#### P2 · ¿Dónde han salido los bugs de verdad? `🤝`

_Optimiza:_ poner pruebas donde el riesgo ya está demostrado.
_Cómo:_ la IA cruza los archivos con más cambios en los últimos meses (Anexo B) con su tamaño y complejidad, y revisa el gestor de tickets. Las personas agregan los incidentes que no quedaron registrados.

- **Respuesta:** No hay historial que cruzar: el repo empezó el 2026-12-22 y no hay incidentes registrados.
- **Evidencia:** `git log`; `docs/ISSUES.md`.
- **Certeza:** alta en que no hay datos.

#### P3 · Cuando un bug llegó a producción, ¿en qué capa debió atraparse y por qué no lo hizo? `🤝`

_Optimiza:_ saber si la arquitectura de pruebas funciona o solo existe.
_Cómo:_ la IA lista los bugs de producción del gestor de tickets (si están etiquetados) y propone la capa. Una persona confirma la causa.

- **Respuesta:** No aplica todavía: la tienda no está publicada. El único bug de código registrado, I-1, se vio en desarrollo y le toca la capa de integración.
- **Evidencia:** `docs/ISSUES.md`; `src/app/queryClient.test.ts`.
- **Certeza:** alta.

### Diseño y límites

#### P4 · ¿Qué parte es lógica pura y qué parte solo conecta piezas? `🤖`

_Optimiza:_ mandar cada cosa a la capa más barata que la cubra.
_Cómo:_ clasificar los módulos de `src/`. Lógica: utilidades, composables o hooks, stores, transformaciones de datos. Conexión: vistas, layouts y wrappers de librerías.

- **Respuesta:** Lógica: `src/lib/`, `src/api/http.ts`, los esquemas de `src/api/catalog.ts` y `src/ui/useSkeleton.ts`. Conexión: `src/app/`, `src/catalog/` (donde `DropModels.tsx` y `DropsPage.tsx` deciden además el orden de los estados) y el resto de `src/ui/`.
- **Evidencia:** lectura de `src/`.
- **Certeza:** alta.

#### P5 · Si refactorizo sin cambiar el comportamiento, ¿cuántas pruebas se rompen? `🤖`

_Optimiza:_ menos falsas alarmas.
_Cómo:_ buscar en las pruebas existentes accesos a detalles internos: la instancia del componente (`wrapper.vm`), espías sobre métodos internos, snapshots grandes de HTML y selectores por clase CSS.

- **Respuesta:** Ninguna por refactor interno: no hay snapshots, espías ni selectores por clase. Una prueba de `HomePage` sí conoce la llave de caché `['catalog', …]`, para forzar una actualización.
- **Evidencia:** `src/catalog/HomePage.test.tsx`.
- **Certeza:** alta.

#### P6 · Si meto un bug a propósito, ¿cuántas pruebas fallan? `🤖`

_Optimiza:_ detectar pruebas decorativas.
_Cómo:_ correr mutation testing (Stryker) en 1 o 2 módulos críticos. La versión manual: cambiar una condición, correr las pruebas y revertir.

- **Respuesta:** 22 de 22 bugs puestos a mano dejaron la suite en rojo. En el catálogo, 12: el reintento (2), conservar los datos (2), el botón ocupado, la zona de las fechas, los tiempos del esqueleto (2), el contrato (2), el mensaje de WhatsApp y el singular. En el marco, 10: el menú (5), las rutas (2), la pregunta de WhatsApp, el título de la pestaña y los pesos. No se corrió Stryker, y nada mide la tarjeta (`srcSet`, acomodo de la foto) ni `ThemeSwitch`.
- **Evidencia:** cada cambio se corrió con `vitest run` y se revirtió, el 2026-12-22.
- **Certeza:** alta en lo probado; media en el resto.

#### P7 · ¿Qué se simula y a qué nivel? `🤖`

_Optimiza:_ que los mocks no mientan.
_Cómo:_ auditar los `vi.mock` / `jest.mock` sobre módulos propios frente a la simulación de red con MSW (Anexo B). Reportar cuáles rompen la regla 5.

- **Respuesta:** Sólo la red, con MSW. No hay ningún `vi.mock`. Una petición sin handler es un error.
- **Evidencia:** `src/test/server.ts` y `src/test/setup.ts`.
- **Certeza:** alta.

#### P8 · ¿Quién garantiza que el contrato con el backend no cambió? `🤝`

_Optimiza:_ que los datos simulados sigan siendo fieles al backend real.
_Cómo:_ la IA revisa si existe un esquema OpenAPI o JSON Schema y si los mocks se validan contra él. Una persona define quién es dueño del contrato y cómo se avisan los cambios.

- **Respuesta:** Zod valida cada archivo al leerlo y el contrato está escrito, pero las factories se hicieron a mano: nada automático avisa si `wotafak-social` cambia el formato antes de publicarlo.
- **Evidencia:** `src/api/catalog.ts`, `docs/catalog-contract.md`, `src/test/catalogFactory.ts`.
- **Certeza:** alta. Falta decidir cómo se avisa un cambio.

### Velocidad del feedback

#### P9 · ¿Cuánto puede esperar quien recibe el resultado en cada etapa? `👤`

_Optimiza:_ tener un presupuesto de tiempo por etapa.
_Cómo:_ llenar la columna "Presupuesto" de la tabla 4.3.

- **Respuesta:** en el pre-commit acepta unos segundos más por las pruebas relacionadas. El presupuesto del CI queda pendiente hasta que haya uno.
- **Evidencia:** Carlos, 2026-12-22.
- **Certeza:** alta en el pre-commit.

#### P10 · ¿Qué pruebas corren en cada momento y por qué ahí? `🤖`

_Optimiza:_ que nada lento bloquee lo rápido.
_Cómo:_ leer la configuración del CI, los scripts de `package.json` y los hooks de git (husky, lint-staged).

- **Respuesta:** en el pre-commit, lint, formato y las pruebas relacionadas con lo que entra. La suite completa va en `npm run verify`, a mano. No hay CI.
- **Evidencia:** `lint-staged` en `package.json` y `.husky/pre-commit`.
- **Certeza:** alta.

#### P11 · ¿Cuáles son las 10 pruebas más lentas y valen lo que cuestan? `🤝`

_Optimiza:_ atacar primero donde más tiempo se pierde.
_Cómo:_ la IA mide con los reportes JSON (Anexo B). Una persona decide cuáles se conservan, se bajan de capa o se borran.

- **Respuesta:** Ninguna pesa: la suite completa tarda alrededor de 1 s.
- **Evidencia:** salida de `npm test`, 2026-12-22.
- **Certeza:** alta.

### Confiabilidad del resultado

#### P12 · ¿Qué porcentaje de las fallas en CI son bugs reales? `🤝`

_Optimiza:_ que el equipo vuelva a confiar en el rojo.
_Cómo:_ la IA revisa el historial del CI, si tiene acceso: reintentos y pruebas que pasan y fallan sin cambios de código. Una persona lo confirma.

- **Respuesta:** No aplica: no hay CI.
- **Evidencia:** no existe `.github/`.
- **Certeza:** alta.

#### P13 · Si una prueba falla, ¿se sabe qué se rompió en menos de un minuto? `🤖`

_Optimiza:_ el tiempo de diagnóstico.
_Cómo:_ revisar los nombres de las pruebas, cuántos comportamientos verifica cada una y si e2e guarda traza, captura o video al fallar.

- **Respuesta:** Sí: cada prueba nombra un comportamiento.
- **Evidencia:** los `*.test.ts(x)`.
- **Certeza:** media: aún no falla ninguna en el uso diario.

#### P14 · ¿Las pruebas dan siempre el mismo resultado? `🤖`

_Optimiza:_ eliminar falsas alarmas.
_Cómo:_ buscar fechas reales, valores aleatorios, temporizadores sin reloj falso, dependencias de zona horaria y esperas fijas. Correr la suite en orden aleatorio y repetida (Anexo B).

- **Respuesta:** Sí, hasta donde se midió: zona horaria fija, reloj falso en el esqueleto y sin esperas fijas. Pasó también en orden aleatorio, una vez.
- **Evidencia:** `vitest.config.ts`; `npx vitest run --sequence.shuffle`.
- **Certeza:** media: no se repitió muchas veces.

### Datos y mantenimiento

#### P15 · ¿Cada prueba crea y limpia sus propios datos? `🤖`

_Optimiza:_ poder correr en paralelo sin fallas al azar.
_Cómo:_ buscar estado compartido entre pruebas: variables de módulo, stores que no se reinician, base de datos compartida en e2e.

- **Respuesta:** Sí: cada prueba crea su `QueryClient` y sus datos, y los handlers se reinician. La excepción es `queryClient.test.ts`, que usa el cliente real de la app y lo vacía al terminar.
- **Evidencia:** `src/test/renderWithQuery.tsx`, `src/test/setup.ts`.
- **Certeza:** alta.

#### P16 · ¿Hay pruebas que repiten lo que ya cubre otra capa? ¿Quién mantiene cada área? `🤝`

_Optimiza:_ el costo de mantenimiento. Borrar también es optimizar.
_Cómo:_ la IA detecta duplicados entre capas. Una persona asigna un dueño a cada área.

- **Respuesta:** No hay duplicados: una sola capa por comportamiento. Falta el dueño de cada área.
- **Evidencia:** los 6 archivos de prueba.
- **Certeza:** alta.

---

## 4. Decisiones `🤝 requiere aprobación`

### 4.1 Forma de la suite

- [ ] **Pirámide:** mucha lógica de negocio. La mayoría de pruebas son unitarias.
- [x] **Trofeo:** un frontend que conecta componentes, store y API con poca lógica propia. La mayoría de pruebas son de integración.
- [ ] **Panal:** muchos servicios que se comunican. La mayoría son de integración por servicio, más contratos.
- [ ] **Empezar arriba y bajar:** legacy sin puntos de inyección. Primero e2e como red de seguridad, y se baja de capa al refactorizar.

**Elegida:** trofeo (Carlos, 2026-12-22) · **Por qué (citar P#):** la tienda conecta el catálogo con la pantalla y tiene poca lógica propia (P4), y lo más grave es que el drop no cargue (P1), que sólo se ve con la pantalla montada y la red simulada.

### 4.2 Capas

| Capa        | Qué prueba                                                         | Herramienta                                                  | Dónde vive                   |
| ----------- | ------------------------------------------------------------------ | ------------------------------------------------------------ | ---------------------------- |
| Estática    | Errores de sintaxis, tipos, malas prácticas                        | {{linter del proyecto}} + {{JSDoc `@ts-check` / TypeScript}} | Configuración                |
| Unitaria    | Utilidades, composables o hooks, stores, transformaciones de datos | Vitest                                                       | `*.test.js` junto al archivo |
| Integración | Componente montado con el store real y la red simulada             | Vitest + Testing Library + MSW                               | {{ }}                        |
| E2E         | Recorridos críticos en un navegador real                           | Playwright                                                   | `e2e/`                       |

### 4.3 Pipeline

| Etapa        | Qué corre                                             | Comando sugerido                                                                 | Presupuesto (P9)           |
| ------------ | ----------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------- |
| Local        | Pruebas relacionadas con lo que editas                | `vitest` (modo watch)                                                            | {{ }} (sugerido: segundos) |
| Pre-commit   | Lint + pruebas relacionadas con los archivos en stage | lint-staged → `vitest related --run`                                             | {{ }} (sugerido: < 30 s)   |
| PR           | Lint, unitarias e integración afectadas, e2e `@smoke` | `vitest run --changed origin/main` · `playwright test --grep @smoke --shard=1/N` | {{ }} (sugerido: < 10 min) |
| Merge a main | Suite completa                                        | `vitest run` · `playwright test`                                                 | {{ }}                      |
| Nocturna     | E2E completo, mutation testing en módulos críticos    | `playwright test` · `npx stryker run`                                            | Sin límite estricto        |

**Notas importantes:**

- `--changed` y `related` siguen los imports **estáticos**. Un `import()` dinámico, como las rutas lazy del router, puede quedar fuera. Por eso la suite completa corre al hacer merge.
- Las pruebas e2e no importan los componentes de la app, así que seleccionarlas por cambios casi no sirve. Se seleccionan por etiquetas.
- En CI, `--changed origin/main` necesita que el checkout traiga la rama base. En GitHub Actions eso es `fetch-depth: 0`.
- El modo watch es para personas: un agente corre `vitest related --run <archivos>`, porque el modo interactivo bloquea su terminal.

### 4.4 Recorridos e2e críticos

| Recorrido        | Por qué es crítico (P1) | Etiqueta            |
| ---------------- | ----------------------- | ------------------- |
| {{p. ej. login}} | {{ }}                   | `@critico` `@smoke` |
| {{ }}            | {{ }}                   | `@critico`          |

### 4.5 Umbrales

- Cobertura de ramas sobre el diff del PR: {{ }} %
- Mutation score en módulos críticos: {{ }} %. Módulos: {{ }}
- Tasa máxima de pruebas inestables: {{ }} %

> Los umbrales guían, no son la meta. Si se persigue un número, se escriben pruebas para inflarlo.

### 4.6 Política de pruebas inestables

1. **Se detecta:** la prueba falla y pasa sin que cambie el código.
2. **Se aparta** con la etiqueta `@cuarentena`, un dueño y una fecha límite.
3. **Se arregla o se borra** antes de esa fecha. No se reintenta en silencio: los reintentos ocultan bugs reales de concurrencia.

---

## 5. Reglas para escribir pruebas (siempre aplican)

**Qué se prueba**

1. El comportamiento observable, lo que ve o recibe quien usa el código. No los detalles internos.
2. **Las assertions salen del comportamiento esperado** (criterio de aceptación, ticket, especificación o una persona), no de leer el código actual. Si el código hace algo distinto a lo esperado, se reporta como posible bug. Nunca se ajusta la prueba al código.
3. Un comportamiento por prueba, y el nombre lo describe: `muestra un error cuando la API responde 500`.
4. En gráficas se prueba la transformación de datos, no los píxeles del canvas.

**Mocks**

5. Se simula en el límite de la red con MSW. Los módulos propios no se simulan. Excepciones: lo no determinista (reloj, valores aleatorios) y los SDKs de terceros sin modo de prueba.
6. Los datos simulados salen de factories que respetan el contrato del backend (P8).

**Selectores**

7. Se usa `getByRole`, `getByLabelText` o `getByText`. `data-testid` solo si no hay alternativa accesible. Nunca clases CSS ni la estructura del DOM.

**Determinismo**

8. Reloj falso para fechas y temporizadores, y zona horaria fija en el script de pruebas. Nada de esperas fijas (`sleep`, `waitForTimeout`): se espera una condición.
9. Cada prueba crea sus propios datos y no depende del orden de ejecución.

**E2E**

10. La sesión se inicia una vez y se reutiliza (`storageState`). Los datos se preparan por API, no por la interfaz.
11. Etiquetas: `@smoke` corre en cada PR, `@critico` marca los recorridos de 4.4 y `@cuarentena` las pruebas apartadas.
12. Traza, captura y video se guardan solo cuando la prueba falla.

**Disciplina**

13. Toda prueba nueva se ve fallar al menos una vez: se rompe el comportamiento a propósito, se confirma el rojo y se revierte.
14. Nunca se borra, se salta ni se debilita una prueba para que el CI pase. Si estorba, se discute.

---

## 6. Métricas

| Métrica                                               | Línea base | Meta  |
| ----------------------------------------------------- | ---------- | ----- |
| Tiempo del PR (p50 / p90)                             | {{ }}      | {{ }} |
| Tasa de pruebas inestables                            | {{ }}      | {{ }} |
| Bugs en producción, por capa donde debieron atraparse | {{ }}      | {{ }} |
| Mutation score en módulos críticos                    | {{ }}      | {{ }} |
| Tiempo para diagnosticar una falla                    | {{ }}      | {{ }} |

---

## 7. Instrucciones para agentes de IA

- Lee las secciones 4 y 5 antes de escribir o cambiar pruebas.
- No respondas las preguntas marcadas 👤. Si una está pendiente y afecta tu tarea, pregunta antes de asumir.
- Responde las 🤖 y tu parte de las 🤝 siempre con evidencia y nivel de certeza. Si no encontraste evidencia, dilo; no lo deduzcas.
- No modifiques la sección 4 sin aprobación explícita. Propón el cambio y di qué respuesta del diagnóstico lo justifica.
- Si el código contradice el comportamiento esperado, detente y repórtalo (regla 2).
- Al entregar pruebas, indica qué comportamiento cubren, qué no cubren, qué supusiste y la evidencia de que fallan cuando el comportamiento se rompe (regla 13).

---

## Anexo A · Prompt para el primer diagnóstico

`/frontend-standards:test-strategy` sigue estos pasos. Sin el plugin, el prompt es:

```text
Lee docs/TESTING.md completo.

1. Responde solo las preguntas marcadas 🤖 y tu parte de las 🤝 de la sección 3,
   con el formato Respuesta / Evidencia / Certeza. No modifiques código ni pruebas.
2. No respondas las preguntas 👤. Para cada una, escribe 2 o 3 preguntas concretas
   que yo pueda contestar rápido, basadas en lo que viste en el repo.
3. No toques la sección 4.
4. Al final, lista los 3 hallazgos con más riesgo y qué tan seguro estás de cada uno.

Escribe tus respuestas en el archivo y muéstrame un resumen.
```

## Anexo B · Comandos útiles

```bash
# P2 · Archivos con más cambios en los últimos 6 meses
git log --since="6 months ago" --name-only --pretty=format: -- src \
  | sort | uniq -c | sort -rn | head -20

# P7 · Mocks de módulos (revisar cuáles son propios)
grep -rnE "vi\.mock|jest\.mock" --include="*.test.*" --include="*.spec.*" \
  --exclude-dir=node_modules .

# P11 · Duraciones por prueba
npx vitest run --reporter=json --outputFile=vitest-report.json
npx playwright test --reporter=json > playwright-report.json

# P14 · Fuentes de no determinismo en pruebas
grep -rnE "Date\.now|new Date\(\)|Math\.random|waitForTimeout" \
  --include="*.test.*" --include="*.spec.*" --exclude-dir=node_modules .

# P14 · Detectar pruebas que dependen del orden o fallan al azar
npx vitest run --sequence.shuffle
npx playwright test --repeat-each=5
```

```js
// Pre-commit · .lintstagedrc.js
export default {
  '*.{js,jsx,ts,tsx,vue}': 'vitest related --run',
};
```
