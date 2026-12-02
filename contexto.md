# contexto.md — traspaso del proyecto Delivra Backoffice

> Pega este archivo al inicio de una conversación con cualquier IA. Es autosuficiente. Detalles en `README.md` y `docs/`.

## 1. Qué es

Backoffice (panel interno) de **Delivra**, plataforma de entregas a domicilio para Honduras (Tegucigalpa, San Pedro Sula, La Ceiba; moneda lempira L; pago contra entrega). Lo usan operadores de despacho, soporte, finanzas, marketing y gestión comercial. Origen: prototipo HTML/JS en `back-ofice.zip` (apps de cliente, repartidor, comercio y backoffice; **solo el backoffice** se portó a React).

## 2. Stack y reglas

- React 18.3 · Vite 5 · Tailwind CSS 3.4 · react-router-dom 6 (BrowserRouter) · **sin** librerías de UI ni de gráficos (SVG propio).
- Docker para todo: `docker compose up --build -d` (prod, :8080) · `docker compose --profile dev up --build` (dev, :5173) · `docker compose --profile qa run --rm qa` (calidad).
- Idioma de la interfaz y de los comentarios: **español (es-HN)**. Dependencias con versión exacta.
- Estilo: tokens en `tailwind.config.js` (verde `#3BB77E`, tinta `#010F1C`, PT Sans). Detalle en `docs/DISENO.md`.

## 3. Mapa del código

| Dónde | Qué |
|---|---|
| `src/screens.js` | **Registro único**: id, ruta, título, ícono, sección, componente (lazy), requisitos y número de insignia. Menú, rutas y paleta Ctrl+K salen de aquí |
| `src/layout/AppShell.jsx` | Menú lateral oscuro, barra superior, cajón móvil, pie con requisitos de la pantalla |
| `src/components/ui.jsx` | `Btn`, `Pill`, `Status`, `Panel`, `PageHead`, `Kpi`, `Table`, `Tabs`, `Chips`, `Toggle`, `Cbox`, `Field`, `Reason`, `Bar`, `Avatar`, `Thumb`, `Photo`, `Legend`, `Note`, `Kv`… |
| `src/components/charts.jsx` | `LineChart`, `VBars`, `HBar`, `Donut`, `Funnel` |
| `src/components/overlays.jsx` | `useUI()` → `openModal`, `openDrawer`, `toast`, `close`; `DialogHead/Body/Foot` |
| `src/components/Kanban.jsx` | Tablero con arrastrar y soltar (Pedidos, Soporte) |
| `src/pages/**` | 37 pantallas; **primera página: `src/pages/Dashboard.jsx` → `/resumen`** |
| `src/lib/imageApi.js` · `usePhoto.js` | Fotos de la web con respaldo local |
| `tests/` · `scripts/qa.mjs` | Calidad |

Secciones del menú: General, Operaciones, Red comercial, Catálogo, Finanzas, Marketing, Publicidad, Diseño y contenido, Clientes y repartidores, Analítica, Configuración, Seguridad y auditoría.

## 4. Convenciones

- Pantalla nueva = archivo en `src/pages/<sección>/` + 1 línea en `screens.js`. Nada más (no tocar `App.jsx` ni el menú).
- Estructura de pantalla: `<PageHead title subtitle actions/>` → `KpiGrid` → `Panel`/`Table`. Reutiliza antes de crear.
- `Table`: `cols={['Pedido','Total>']}` (el sufijo `>` alinea a la derecha); filas como `[celdas]` o `{cells, onClick, sel}`.
- Acciones de excepción (reasignar, cancelar, ajustar) siempre con `Reason` (motivo obligatorio → auditoría).
- Toda acción sin backend muestra `toast(...)`; los estados cambian en memoria.
- Accesibilidad obligatoria: un `h1` por pantalla, `aria-label` en botones/campos sin texto, `alt` en imágenes, `role="switch"` en interruptores. El test lo exige.
- Textos con tipografía real (’ “ ”) y cifras con `.mono`; importes con `L()` de `lib/format.js`.
- Antes de entregar: `docker compose --profile qa run --rm qa` debe terminar en APROBADO.

## 5. Decisiones que no hay que revertir sin motivo

1. Registro único de pantallas (evita menú/rutas duplicados).
2. Las claves de Unsplash/Pexels **nunca** viajan al navegador: las agrega el proxy (nginx en prod, Vite en dev). El navegador llama a `/api/images/<proveedor>/…`.
3. `/config.js` se genera en tiempo de ejecución (`IMAGE_PROVIDER`), sin reconstruir la imagen.
4. CSP sin `unsafe-inline` en scripts; solo `style-src-attr 'unsafe-inline'` por los estilos de React.
5. `react/jsx-key` está apagada **solo** en `src/pages/` (falsos positivos de `Table`); los tests detectan llaves faltantes reales.
6. Contenedor de producción sin root, `no-new-privileges`, `cap_drop: ALL`.

## 6. Estado

| Hecho | Pendiente |
|---|---|
| 37 pantallas con interacciones del prototipo, rutas reales, paleta Ctrl+K, responsive | **Inicio de sesión y guardián de rutas** (el prototipo no tenía login de backoffice) |
| Docker (dev, prod, qa), nginx endurecido, proxy de fotos | Backend real: reemplazar datos de ejemplo por API (ver `docs/ARQUITECTURA.md`) |
| Lint + pruebas + auditoría estática | Mapa real (Leaflet/Google Maps) en Despacho/Zonas |
| Headers documentados (`docs/API-HEADERS.md`) | Persistencia, i18n (hoy solo es-HN), pruebas E2E en navegador real |
| | **Primera ejecución real de `docker compose` y de las fotos remotas** (no se pudieron probar al escribirlo) |

## 7. Qué NO se verificó

`Dockerfile` y `docker-compose.yml` no se ejecutaron (sin Docker en el entorno de autoría); la plantilla de nginx sí se probó con nginx 1.24 real (rutas, headers, proxy, caché). Fotos remotas probadas solo con respuestas simuladas; sin prueba visual en navegador real. Si algo falla al arrancar, empieza por `docker compose logs app`.

## 8. Prompt sugerido para continuar

> Lee `contexto.md`, `README.md` y `docs/ARQUITECTURA.md`. Trabajamos en el backoffice de Delivra (React + Tailwind + Docker). Continúa con: **[tarea]**. Respeta las convenciones de la sección 4, reutiliza los componentes de `src/components`, registra cualquier pantalla nueva en `src/screens.js`, y termina ejecutando el QA (`docker compose --profile qa run --rm qa`); si cambias algo estructural, actualiza `contexto.md`.

Siguientes tareas recomendadas, en orden: (1) pantalla de ingreso + guardián de rutas; (2) capa `src/lib/api.js` con los headers de `docs/API-HEADERS.md` §3; (3) conectar Pedidos y Despacho a un API; (4) mapa real.
