# Arquitectura

## Capas

```
src/
├── main.jsx            Punto de entrada: BrowserRouter + UIProvider
├── App.jsx             Rutas generadas desde el registro de pantallas
├── screens.js          ★ Registro único: menú, rutas, paleta Ctrl+K y requisitos
├── layout/             AppShell (menú lateral, barra superior), CommandPalette
├── components/         Sistema visual reutilizable (sin lógica de negocio)
│   ├── ui.jsx            Btn, Pill/Status, Panel, Kpi, Table, Tabs, Chip(s), Toggle, Field, Bar, Avatar, Thumb, Photo…
│   ├── charts.jsx        LineChart, VBars, HBar, Donut, Funnel (SVG propio, sin librerías)
│   ├── Kanban.jsx        Tablero con arrastrar y soltar (pedidos y soporte)
│   ├── MapSVG.jsx        Mapa ilustrado (sustituible por Leaflet/Google Maps)
│   ├── overlays.jsx      UIProvider: modal, drawer, toast (useUI)
│   └── Icon.jsx + icons.js  86 íconos de trazo (rutas SVG del prototipo)
├── pages/              37 pantallas, una por archivo, agrupadas por sección del menú
├── data/               Datos de ejemplo compartidos (pedidos, tickets, temas)
└── lib/                format.js (L, N, signed), hooks.js, photos.js, imageApi.js, usePhoto.js
```

## Decisiones

| Decisión | Motivo |
|---|---|
| **Registro único `screens.js`** | Agregar una pantalla = 1 archivo + 1 línea. Menú, rutas, paleta y documentación salen de ahí |
| **Carga diferida por pantalla** (`React.lazy`) | El bundle principal queda ≈ 66 KB gzip; cada pantalla pesa 1–3 KB gzip |
| **Tailwind con tokens del prototipo** (`tailwind.config.js`) | Mismos colores/sombras/radios que las apps Flutter (`tokens.dart`); un solo lugar para cambiar la marca |
| **Pocas clases `@layer components`** (`panel`, `small`, `lbl`, `row`, `between`, `kico`) | Patrones que se repiten cientos de veces; el resto va como utilidades en el JSX |
| **Gráficos en SVG propio** | Cero dependencias, mismo aspecto del prototipo y bundle pequeño |
| **Overlays por contexto (`useUI`)** | `openModal`, `openDrawer`, `toast` desde cualquier pantalla; Esc cierra; un solo punto de accesibilidad |
| **`Table` con celdas como arreglos** | Cada pantalla declara columnas y filas; el sufijo `>` en un encabezado alinea la columna a la derecha (importes) |
| **Datos de ejemplo dentro de cada pantalla** | Fiel al prototipo y fácil de reemplazar por `fetch` pantalla por pantalla |
| **Proxy de fotos en el servidor** | Las claves de Unsplash/Pexels nunca llegan al navegador (ver [API-HEADERS.md](API-HEADERS.md)) |
| **Configuración en tiempo de ejecución (`/config.js`)** | Cambiar `IMAGE_PROVIDER` no requiere reconstruir la imagen |

## Flujo de datos actual

Todo es **estado local de React con datos de ejemplo** (no hay backend). Las acciones (aprobar, asignar, cerrar periodo…) cambian el estado en memoria y muestran un toast; recargar la página restaura los datos. La excepción son las fotos remotas, que se guardan en `sessionStorage`.

## Cómo conectar un backend

1. Crear `src/lib/api.js` con un `fetch` que agregue los headers de la sección 3 de [API-HEADERS.md](API-HEADERS.md).
2. Reemplazar la constante de datos de una pantalla por un hook (`useQuery`-style o `useEffect`) y conservar la forma de las filas: la UI no cambia.
3. Dar de alta el proxy `/api/` en `docker/nginx.conf.template` (mismo patrón que `/api/images/`) y la CSP `connect-src` si el API vive en otro origen.
4. Autenticación: agregar una ruta `/ingreso` fuera de `AppShell` y proteger las demás con un componente guardián.

## Interacciones fieles al prototipo

Tablero de pedidos y soporte con arrastrar/soltar · detalle de pedido con línea de tiempo · asignación de repartidor con motivo obligatorio · mapa de calor que cambia cada 2 s · simulador de tarifa (máx(mínima, base + km × distancia) × demanda, tope ×1.5) · asistente de campaña de 4 pasos · vista previa de temas en vivo · plantillas de notificación con variables · matriz de permisos · aprobaciones que se retiran al decidir · caja COD con conciliación · cascada de rentabilidad · paleta Ctrl/⌘+K.

## Diferencias respecto al prototipo

- El prototipo era una presentación de pantallas dentro de un marco de 1440×900; aquí es una **aplicación responsive** (menú lateral que se vuelve cajón en móvil, tablas con scroll horizontal).
- Rutas reales (`/pedidos`, `/despacho`…) en lugar de `#id`.
- «Ver como» (soporte a comercios) muestra el aviso y registra la acción; el portal de comercios no forma parte de este repo.
- Datos añadidos para completar vistas que el prototipo mostraba solo con un registro (p. ej. verticales distintas de Farmacias, país distinto de Honduras, liquidaciones de repartidores).
