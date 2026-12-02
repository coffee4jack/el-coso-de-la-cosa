# Headers de API y red

Este documento lista **todos** los headers HTTP que usa el proyecto: los que envía el navegador, los que agrega el proxy al hablar con los proveedores de fotos, los que devuelve nginx y los que se proponen para el API del backoffice. `scripts/qa.mjs` falla si el código o la configuración usan un header que no aparece aquí.

> Estado: **implementado** = existe en el código/configuración de este repo. **Propuesta** = diseño para el backend futuro (el repo no incluye backend).

## 1. Flujo de las fotos de la web

```
Navegador ──(1)──▶ nginx / Vite  ──(2)──▶ api.unsplash.com | api.pexels.com
            mismo origen            agrega Authorization       │
Navegador ◀──(4)── nginx (caché 24 h) ◀──(3)── respuesta ◀─────┘
Navegador ──(5)──▶ images.unsplash.com | images.pexels.com   (la imagen en sí, por <img>)
```

1. El navegador llama a `/api/images/unsplash/...` o `/api/images/pexels/...` **sin credenciales**.
2. El proxy agrega la clave (variable de entorno del contenedor). La clave nunca llega al bundle ni al navegador.
3. La respuesta trae los límites de uso; nginx la guarda 24 h para ahorrar peticiones.
4. El front elige la foto y guarda el resultado en `sessionStorage`.
5. Las imágenes se piden directo a los CDN de cada proveedor (permitidos en `img-src` de la CSP).

Si falta la clave, el proxy responde `503` y la app muestra las fotos locales de `public/img/` (respaldo siempre disponible).

### 1.1 Navegador → nuestro proxy (implementado, `src/lib/imageApi.js`)

| Header | Valor | Para qué |
|---|---|---|
| `Accept` | `application/json` | Pedir JSON |
| `Accept-Version` | `v1` | Solo Unsplash: fija la versión del API (también lo fuerza el proxy) |

El navegador **no** envía `Authorization` (lo verifica el QA y `tests/images.test.js`).

### 1.2 Proxy → Unsplash (implementado, `docker/nginx.conf.template` y `vite.config.js`)

| Header | Valor | Para qué |
|---|---|---|
| `Authorization` | `Client-ID <UNSPLASH_ACCESS_KEY>` | Autenticación de la aplicación |
| `Accept-Version` | `v1` | Versión del API |
| `Host` | `api.unsplash.com` | Enrutar correctamente tras el proxy |
| `Cookie` | *(vacío)* | No reenviar cookies del usuario al tercero |

Endpoint usado: `GET /search/photos?query=…&per_page=1&orientation=squarish&content_filter=high`.

### 1.3 Proxy → Pexels (implementado)

| Header | Valor | Para qué |
|---|---|---|
| `Authorization` | `<PEXELS_API_KEY>` (sin prefijo) | Autenticación |
| `Host` | `api.pexels.com` | Enrutar tras el proxy |
| `Cookie` | *(vacío)* | No reenviar cookies |

Endpoint usado: `GET /v1/search?query=…&per_page=1&size=small`.

### 1.4 Headers de respuesta que se leen o se generan

| Header | Quién | Uso |
|---|---|---|
| `X-Ratelimit-Limit` | Unsplash y Pexels | Cupo total de la ventana |
| `X-Ratelimit-Remaining` | Unsplash y Pexels | El front lo lee: con **≤ 1** abre un cortafuegos y deja de pedir fotos remotas esa sesión (usa las locales) |
| `HTTP 429` | Ambos | También abre el cortafuegos |
| `Set-Cookie` | Proveedor | nginx lo oculta (`proxy_hide_header`) y lo ignora para el caché |
| `Cache-Control` / `Expires` | Proveedor | nginx los ignora para forzar caché de 24 h en las búsquedas |
| `X-Cache-Status` | nginx | `HIT` / `MISS` / `EXPIRED`: depuración del caché del proxy |

Límites por defecto de cada proveedor al momento de escribir esto (confirmar en su documentación oficial, pueden cambiar): Unsplash en modo demo ≈ 50 peticiones/hora (más tras la aprobación de producción); Pexels ≈ 200 peticiones/hora y 20 000/mes.

### 1.5 Atribución y términos

- Unsplash y Pexels piden mostrar el crédito del fotógrafo. Hoy el crédito se expone en el atributo `title` de cada imagen (`usePhoto` → `credit`). Si las fotos pasan a un sitio público, añadir crédito visible.
- Unsplash exige usar las URLs de `images.unsplash.com` tal cual (hotlink) y registrar la descarga (`download_location`) cuando una foto se descarga o se usa como contenido final. El backoffice solo las muestra.
- Revisar los términos de cada proveedor antes de publicar.

## 2. Headers que devuelve nuestro nginx (implementado, `docker/security-headers.conf`)

| Header | Valor | Protege contra |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; style-src-attr 'unsafe-inline'; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com https://images.pexels.com; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'` | XSS, inyección de scripts, exfiltración a dominios no listados |
| `X-Content-Type-Options` | `nosniff` | Ejecución de archivos con tipo MIME adivinado |
| `X-Frame-Options` | `DENY` | Clickjacking (refuerza `frame-ancestors`) |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Fuga de URLs internas a terceros |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Uso de APIs del navegador que el backoffice no necesita |
| `Cross-Origin-Opener-Policy` | `same-origin` | Ataques entre ventanas (tipo Spectre) |
| `Cache-Control` | `public, max-age=31536000, immutable` en `/assets/`; `public, max-age=2592000` en `/img/`; `no-cache` en `index.html` y rutas; `no-store` en `/config.js` | Caché correcto sin servir versiones viejas |
| `Content-Encoding` | `gzip` | Lo agrega nginx para CSS, JS, JSON y SVG |

`style-src-attr 'unsafe-inline'` es necesario porque React escribe estilos en línea (`style={{…}}`); los scripts siguen sin permitir `unsafe-inline` ni `eval`.

## 3. Contrato propuesto para el API del backoffice (propuesta)

El prototipo exige idempotencia, auditoría con motivo, alcance por país/comercio/sucursal y webhooks firmados con protección contra repetición. Esta es la forma sugerida de llevarlo a headers cuando exista el backend:

| Header | Dirección | Cuándo | Origen del requisito |
|---|---|---|---|
| `Authorization: Bearer <jwt>` | Petición | Siempre | RF-IAM-002/003 (roles aplicados en el servidor) |
| `Accept-Language: es-HN` | Petición | Siempre | RF-ADM-012 (regional) |
| `Idempotency-Key: <uuid>` | Petición | `POST` que crean pedidos, ajustes, asignaciones | Pantalla Pedidos: «clave de idempotencia ok» |
| `X-Request-Id: <uuid>` | Petición y respuesta | Siempre | RNF-018 / trazabilidad en Auditoría |
| `X-Audit-Reason: <texto codificado>` | Petición | Acciones de excepción (reasignar, cancelar, ajustar) | «Motivo obligatorio, queda en auditoría» (la alternativa es enviarlo en el cuerpo) |
| `X-Scope: country=HN;city=TGU` | Petición | Operadores con alcance limitado | RF-IAM-004 (permisos por país, comercio, sucursal) |
| `If-Match: <etag>` / `ETag` | Petición / respuesta | Edición de contratos, tarifas, flags | Versionado y reversión de flags/tarifas |
| `Retry-After` | Respuesta | `429` y `503` | Reintentos con espera creciente |
| `X-Delivra-Signature: t=<epoch>,v1=<hmac-sha256>` | Webhook entrante | Siempre | RF-INT-007 «firma, marca de tiempo y protección contra repeticiones» |
| `X-Delivra-Delivery-Id: <uuid>` | Webhook entrante | Siempre | Procesamiento idempotente |

Reglas sugeridas para el webhook: rechazar si `t` tiene más de 5 minutos de antigüedad, comparar la firma con comparación de tiempo constante y descartar `Delivery-Id` ya procesados.
