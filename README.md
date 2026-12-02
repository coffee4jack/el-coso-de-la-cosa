# Delivra · Backoffice

Panel de operaciones de Delivra (plataforma de entregas para Honduras): pedidos, despacho, comercios, finanzas, marketing, repartidores, seguridad y más. Construido en **React 18 + Tailwind CSS + Vite**, con rutas reales, componentes reutilizables y todo corriendo en **Docker**.


# **Como correrlo en desarrollo:**
```bash
docker compose --profile dev up --build
```


## Arranque rápido (solo Docker)

```bash
cp .env.example .env                              # PowerShell: Copy-Item .env.example .env

docker compose up --build -d                      # producción  → http://localhost:8080
docker compose --profile dev up --build           # desarrollo  → http://localhost:5173 (recarga en caliente)
docker compose --profile qa run --rm qa           # control de calidad completo → ./qa-report/qa-report.md
```

La primera página (`/resumen`, Resumen ejecutivo) es la de entrada: `/` redirige a ella.

## Qué incluye

- **37 pantallas** en 12 secciones del menú: General, Operaciones, Red comercial, Catálogo, Finanzas, Marketing, Publicidad, Diseño y contenido, Clientes y repartidores, Analítica, Configuración, Seguridad y auditoría. Inventario completo en [docs/PANTALLAS.md](docs/PANTALLAS.md).
- **Enrutamiento modular**: una pantalla = un archivo en `src/pages/` + una línea en `src/screens.js`. De ese registro salen el menú, las rutas, la paleta **Ctrl/⌘+K** y la documentación.
- **Sistema de componentes** reutilizable (`src/components/`): botones, tablas, KPIs, gráficos SVG, kanban con arrastrar y soltar, modal/drawer/toast, mapa.
- **Responsive**: menú lateral que se vuelve cajón en móvil.
- **Fotos de la web** (Unsplash o Pexels) con proxy en el servidor y respaldo local; headers documentados en [docs/API-HEADERS.md](docs/API-HEADERS.md).
- **Contenedor de producción endurecido**: nginx sin root, CSP estricta, caché y `HEALTHCHECK`.
- **Control de calidad exhaustivo**: lint + 150+ pruebas + auditoría estática (ver [docs/QA.md](docs/QA.md)).

## Estructura

```
├── src/                 Código de la aplicación (ver docs/ARQUITECTURA.md)
│   ├── screens.js         ★ registro de pantallas (menú + rutas + paleta)
│   ├── layout/            AppShell y paleta de comandos
│   ├── components/        ui.jsx, charts.jsx, Kanban.jsx, MapSVG.jsx, overlays.jsx, Icon.jsx
│   ├── pages/             37 pantallas por sección
│   ├── data/  lib/        datos de ejemplo · formato, hooks, fotos
├── public/img/          12 fotos de respaldo
├── tests/               Vitest + Testing Library
├── scripts/             qa.mjs (auditoría) · gen-docs.mjs (genera PANTALLAS.md)
├── docker/              nginx.conf.template · security-headers.conf
├── Dockerfile  docker-compose.yml  .env.example  .dockerignore
├── docs/                ARQUITECTURA · DISENO · DOCKER · API-HEADERS · PANTALLAS · QA
├── contexto.md          Traspaso entre IAs
└── README.md
```

## Agregar una pantalla

1. Crea `src/pages/<seccion>/MiPantalla.jsx` con `export default function MiPantalla()` usando `PageHead`, `Panel`, `Table`, `Kpi`… de `src/components/ui`.
2. Añade una línea en `src/screens.js`: `s('id', 'mi-ruta', 'Título', 'icono', 'Sección', () => import('./pages/seccion/MiPantalla.jsx'), ['RF-XXX-001'])`.
3. `npm run docs` (o `docker compose --profile qa run --rm qa`) regenera la documentación y valida todo.

## Comandos (si tienes Node 22)

`npm ci` · `npm run dev` · `npm run build` · `npm run lint` · `npm test` · `npm run docs` · `npm run qa:all`

## Documentación

| Documento | Contenido |
|---|---|
| [contexto.md](contexto.md) | Estado, decisiones y siguiente paso para continuar con otra IA |
| [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) | Capas, decisiones y cómo conectar un backend |
| [docs/DISENO.md](docs/DISENO.md) | Tokens, componentes y reglas de accesibilidad |
| [docs/DOCKER.md](docs/DOCKER.md) | Servicios, variables, seguridad y problemas frecuentes |
| [docs/API-HEADERS.md](docs/API-HEADERS.md) | Todos los headers: fotos, nginx y contrato propuesto del API |
| [docs/PANTALLAS.md](docs/PANTALLAS.md) | Las 37 pantallas con ruta, archivo y requisitos |
| [docs/QA.md](docs/QA.md) | Qué se verifica, resultados y límites |

## Estado y límites

Los datos son **de ejemplo** (estado en memoria, sin backend ni login). El diseño y las interacciones salen del prototipo `back-ofice.zip`. Docker (Dockerfile y compose) y las fotos remotas **no se pudieron ejecutar** donde se escribió el proyecto; la configuración de nginx sí se probó con nginx real. Ver «Límites conocidos» en [docs/QA.md](docs/QA.md).
