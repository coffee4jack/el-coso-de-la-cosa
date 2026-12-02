# Control de calidad

Hay tres capas. La tercera se ejecuta sola dentro de Docker:

```bash
docker compose --profile qa run --rm qa     # lint → pruebas → docs al día → build → auditoría estática
```

(equivale a `npm run qa:all` si tienes Node; el informe queda en `qa-report/qa-report.md`).

| Capa | Herramienta | Qué verifica |
|---|---|---|
| 1. Lint | ESLint 9 + react + react-hooks | Variables sin usar, reglas de hooks, JSX correcto (0 advertencias permitidas) |
| 2. Pruebas | Vitest + Testing Library (jsdom) | Registro, formato, renderizado de las 37 pantallas, accesibilidad, interacciones y proveedor de fotos |
| 3. Auditoría estática | `scripts/qa.mjs` | Docker, seguridad, rendimiento, accesibilidad, documentación |

## Qué cubren las pruebas (`tests/`)

- **`registry.test.js`** — 37 pantallas; ids y rutas únicos; slugs válidos; íconos existentes; requisitos con formato válido; cada archivo existe; orden y grupos del menú; las 12 fotos locales; helpers de formato.
- **`screens.test.jsx`** — para cada una de las 37 pantallas: se renderiza sin `console.error` (detecta llaves repetidas, props inválidas, hooks mal usados), muestra sus requisitos, y cumple accesibilidad (un `h1`, botones y campos con nombre, imágenes con `alt`). Además: redirección de `/`, página 404, y 37 enlaces en el menú.
- **`interactions.test.jsx`** — paleta Ctrl+K; Esc cierra el drawer; filtros de la tabla de pedidos; arrastrar y soltar del kanban; alta y tachado de tickets; asignación de despacho con modal; mapa de calor que cambia por temporizador; **simulador de tarifa con valores calculados a mano** (L 39.20 → L 58.80 con ×1.5 → L 37.50); asistente de campaña de 4 pasos; aprobaciones (contador y filtro); caja COD; temas; cascada de rentabilidad (L 30.36); plantilla de notificaciones; flag de fidelización; pestañas de comercios y reportes.
- **`images.test.js`** — los headers que construye el navegador (sin `Authorization`), la lectura de `X-Ratelimit-Remaining` y HTTP 429 (cortafuegos), caché, deduplicación y respaldo ante errores.

## Qué cubre la auditoría estática (`scripts/qa.mjs`)

| Área | Verificaciones |
|---|---|
| Estructura | 37 pantallas con archivo; sin archivos huérfanos; archivos de contenedor y documentación presentes |
| Docker | Etapas `base/dev/qa/build/prod`, `HEALTHCHECK`, nginx sin root; servicios y endurecimiento de compose; `.dockerignore`/`.gitignore`; dependencias con versión exacta y lockfile |
| Seguridad | Headers obligatorios y CSP sin `unsafe-inline`/`eval` en scripts; cada `location` conserva los headers; el navegador nunca envía `Authorization`; sin `eval`, `innerHTML`, `document.write`, `http://` ni `console.log`; sin secretos en código ni `dist`; `npm audit` de producción |
| Rendimiento | Presupuesto de bundle (principal ≤ 250 KB, chunks ≤ 40 KB, CSS ≤ 60 KB); ≥ 37 chunks; fotos ≤ 80 KB c/u y ≤ 900 KB en total; fuentes con `preconnect` |
| Accesibilidad | `lang="es"`, viewport, título; `prefers-reduced-motion`; `<img>` con `alt` |
| Documentación | Todos los documentos existen; `PANTALLAS.md` al día; README/contexto mencionan secciones y comandos Docker; **cada header usado está documentado**; sin enlaces relativos rotos |

## Decisiones de calidad

- **`react/jsx-key` apagada solo en `src/pages/`**: las celdas de `<Table rows={[[…]]}>` son arreglos literales con llaves internas de `Table` y la regla daba 112 falsos positivos. Las llaves que faltan en `.map()` las detecta `screens.test.jsx` (React avisa por `console.error` y el test falla).
- **Hallazgos que el QA encontró y se corrigieron** durante la construcción:
  - Campos de formulario sin nombre accesible (`Field` ahora usa `aria-label`) y 63 casillas de la matriz de permisos sin nombre (`Cbox` recibe `label`).
  - 6 imports sin usar.
  - `react-router-dom` 6.28 con **vulnerabilidad alta** según `npm audit` → actualizado a 7.18.7 (versión corregida; mismas importaciones, sin cambios de código).
  - Dependencias de desarrollo con `^` → fijadas a versión exacta.
  - Foto `pastries.jpg` de 83 KB (> 80 KB) → recomprimida.
  - **Error real en `nginx.conf.template`**: `set $unsplash …` iba después de `rewrite … break`, que detiene los `set` siguientes; el proxy habría respondido 500 («invalid URL prefix»). Se detectó probando con nginx real, se corrigió y se agregó una verificación al `qa.mjs` que falla si vuelve a ocurrir (comprobado contra la plantilla con el error).

## Resultado de la última ejecución

Entrega actual (2 dic 2026): **lint 0 advertencias · 158 pruebas aprobadas (4 archivos, estables en 3 corridas seguidas) · auditoría estática 28/28 · `npm audit` de producción sin vulnerabilidades altas**. Presupuestos: bundle principal 199 KB (67 KB gzip), 41 chunks, CSS 33 KB, fotos 12 archivos < 80 KB.

## Límites conocidos (qué NO se verificó)

- **Docker no se ejecutó en el entorno donde se escribió el proyecto** (no tenía Docker). Lo que sí se probó: la plantilla de nginx se renderizó con `envsubst` y se ejecutó con **nginx 1.24 real** (`nginx -t` y peticiones con `curl`: `/healthz`, `/config.js`, fallback SPA en rutas profundas, headers de seguridad, caché inmutable de `/assets/`, gzip, `404` de assets inexistentes, `503` sin clave, y contra un servidor de eco: inyección de `Authorization`/`Accept-Version`/`Host`, eliminación de `Cookie`, ocultamiento de `Set-Cookie`, paso de `X-Ratelimit-Remaining` y caché `MISS`→`HIT`). No se probaron el `Dockerfile` ni `docker-compose.yml` (solo sintaxis YAML y reglas del `qa.mjs`) ni la imagen `nginx-unprivileged` 1.27; **la primera ejecución real de `docker compose up --build` es tuya**.
- **Fotos remotas**: el entorno no tenía salida a Internet hacia Unsplash/Pexels. La lógica está probada con respuestas simuladas, no contra los servicios reales.
- **Navegador real**: las pruebas usan jsdom. Layout, arrastrar y soltar con el ratón real, y el aspecto visual deben revisarse a ojo en Chrome/Edge/Firefox y en móvil.
- Sin pruebas de carga, ni de contraste de color automatizadas (los tokens del prototipo declaran contraste AA, no verificado aquí).
