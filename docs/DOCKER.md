# Docker

Todo el proyecto corre en contenedores: desarrollo, producción y control de calidad. No necesitas Node instalado en tu máquina.

Requisitos: Docker Desktop (Windows/macOS) o Docker Engine con el plugin `compose` v2.

## Servicios

| Servicio | Perfil | Puerto | Para qué |
|---|---|---|---|
| `app` | *(por defecto)* | 8080 | Producción local: nginx sin privilegios sirviendo `dist/` |
| `dev` | `dev` | 5173 | Vite con recarga en caliente; monta `src/`, `public/` y la configuración |
| `qa` | `qa` | — | Lint + pruebas + build + auditoría estática; escribe `./qa-report/qa-report.md` |

## Comandos

```bash
cp .env.example .env                              # en PowerShell: Copy-Item .env.example .env

docker compose up --build -d                      # producción → http://localhost:8080
docker compose --profile dev up --build           # desarrollo → http://localhost:5173
docker compose --profile qa run --rm qa           # control de calidad completo
docker compose logs -f app                        # ver registros
docker compose down                               # detener y borrar contenedores
```

Puertos ocupados: cambia `APP_PORT` en `.env`.

## Etapas del `Dockerfile`

| Etapa | Base | Contenido |
|---|---|---|
| `base` | `node:22-alpine` | `npm ci` con versiones exactas (`package-lock.json`) |
| `dev` | `base` | `npm run dev` (Vite, `usePolling` para volúmenes en Windows/macOS) |
| `qa` | `base` | `npm run qa:all` |
| `build` | `base` | `npm run build` → `dist/` |
| `prod` | `nginxinc/nginx-unprivileged:1.27-alpine` | Solo `dist/` + nginx; usuario sin root; `HEALTHCHECK` en `/healthz` |

## Variables de entorno (`.env`)

| Variable | Defecto | Descripción |
|---|---|---|
| `APP_PORT` | `8080` | Puerto publicado de `app` |
| `IMAGE_PROVIDER` | `local` | `local`, `unsplash` o `pexels` |
| `UNSPLASH_ACCESS_KEY` | vacío | Clave de Unsplash (solo la usa el proxy) |
| `PEXELS_API_KEY` | vacío | Clave de Pexels (solo la usa el proxy) |

Para usar fotos de la web: elige el proveedor, pon su clave en `.env` y reinicia (`docker compose up -d --force-recreate`). Sin clave, la app usa las fotos locales. Detalle de headers en [API-HEADERS.md](API-HEADERS.md).

## Seguridad del contenedor de producción

- Imagen sin root (`nginx-unprivileged`, UID 101), `no-new-privileges`, `cap_drop: ALL`.
- Headers de seguridad y CSP estricta (ver [API-HEADERS.md](API-HEADERS.md)).
- Las claves viven solo en variables de entorno del contenedor, no en la imagen ni en el bundle.
- `.dockerignore` deja fuera `.env`, `node_modules`, `.git` y los informes.

## Problemas frecuentes

| Síntoma | Causa y solución |
|---|---|
| El hot-reload no refresca en Windows | Ya usa polling; si persiste, mueve el proyecto dentro del sistema de archivos de WSL2 |
| `port is already allocated` | Cambia `APP_PORT` o detén el servicio que usa 8080/5173 |
| Las fotos siguen siendo locales | `IMAGE_PROVIDER` en `local`, clave vacía o cupo agotado (`X-Ratelimit-Remaining`); revisa `docker compose logs app` y la pestaña Red del navegador |
| `503` en `/api/images/...` | Falta la clave del proveedor elegido |
| Cambié `src/` y en `app` no se ve | `app` es la build de producción: ejecuta `docker compose up --build -d` o usa `dev` |
