# Sistema de diseño

Heredado del prototipo (mismos tokens que las apps Flutter). Fuente de verdad: `tailwind.config.js`.

## Color

| Token Tailwind | Valor | Uso |
|---|---|---|
| `ink` | `#010F1C` | Texto, menú lateral, botones oscuros |
| `accent` | `#3BB77E` | Marca, acción primaria, estados positivos |
| `accent-hover` / `accent-text` / `accent-sub` | `#34A671` / `#2E9A68` / `#E6F6EE` | Hover, texto sobre fondo claro, fondo suave |
| `warn` · `warn-text` · `warn-sub` | `#E29A2D` · `#B9741A` · `#FBF1E2` | Alertas, estados pendientes |
| `danger` · `danger-sub` | `#E5484D` · `#FCE9EA` | Errores, cancelado, riesgo |
| `info` · `info-sub` | `#3B82F6` · `#E8F0FE` | Informativo, en ruta, asignado |
| `canvas` · `subtle` · `surface` | `#F4F5F7` · `#F0F1F3` · `#FFFFFF` | Fondo de página, fondos suaves, tarjetas |
| `text2` · `muted` | `#5B6470` · `#999999` | Texto secundario, encabezados de tabla |
| `line` · `line2` | `rgba(1,15,28,.08)` · `.16` | Bordes y divisores |
| `sand` · `star` | `#EDE9E0` · `#F5B301` | Destacado de marca, estrellas |

## Tipografía

PT Sans (400/700) cargada desde Google Fonts con respaldo del sistema. **Cifras tabulares** (`.mono`) en importes y tablas.

## Forma y movimiento

- Radios: tarjetas 16 px, tiles 14 px, controles 10 px, pastillas y chips completos.
- Sombras: `shadow-panel` (borde + sombra mínima), `shadow-card`, `shadow-modal`.
- Curvas `ease-out cúbica` (`ease-out`) y de cajón (`ease-drawer`); animaciones cortas (150–400 ms). Un backoffice es de uso intensivo: casi no anima.
- El conteo animado de KPIs respeta `prefers-reduced-motion`.

## Componentes (`src/components/ui.jsx`)

| Componente | Variantes / props clave |
|---|---|
| `Btn` | `variant`: `primary` · `line` · `ink` · `red`; `size`: `md` · `sm`; `icon` |
| `Pill` / `Status` | `tone`: `ok` · `warn` · `red` · `info` · `gray` · `ink`; `Status` mapea textos (Activo, Cancelado, En ruta…) a tonos |
| `Kpi` | `value` numérico con conteo animado, `dec`, `pre`, `suf`, `up` (verde/rojo/neutro) |
| `Table` | `cols` (sufijo `>` = derecha), `rows` (`[celdas]` o `{cells, onClick, sel}`) |
| `Tabs`, `Chips`, `Chip` | Selección única; `Chips` aplica el estilo verde de filtro |
| `Toggle`, `Cbox`, `Radio` | Con `aria-label` obligatorio por la regla de accesibilidad del QA |
| `Field`, `Reason`, `SearchBox` | Campos con etiqueta accesible; `Reason` = motivo para auditoría |
| `Bar`, `Avatar`, `Thumb`, `Photo`, `Legend`, `Note`, `Kv` | Utilidades de presentación |
| `useUI()` | `openModal(nodo, {wide})`, `openDrawer(nodo)`, `toast(msg, icono)`, `close()` + `DialogHead/Body/Foot` |

## Accesibilidad (regla del proyecto)

Toda pantalla pasa un test automático: un solo `h1`, todo botón con nombre accesible, todo campo con etiqueta, toda imagen con `alt`. Los modales usan `role="dialog"`, cierran con Esc y los interruptores usan `role="switch"`.
