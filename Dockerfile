# syntax=docker/dockerfile:1.7
# Delivra Backoffice · imágenes: dev (hot-reload) · qa (control de calidad) · prod (nginx sin root)
ARG NODE_VERSION=22-alpine
ARG NGINX_VERSION=1.27-alpine

# ── base: dependencias instaladas con versiones exactas (package-lock.json) ──
FROM node:${NODE_VERSION} AS base
WORKDIR /app
ENV NPM_CONFIG_UPDATE_NOTIFIER=false NPM_CONFIG_FUND=false NPM_CONFIG_AUDIT=false
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ── dev: Vite con recarga en caliente (el código se monta como volumen) ──
FROM base AS dev
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ── qa: lint + pruebas + build + auditoría estática; escribe qa-report/qa-report.md ──
FROM base AS qa
COPY . .
CMD ["npm", "run", "qa:all"]

# ── build: genera dist/ ──
FROM base AS build
COPY . .
RUN npm run build

# ── prod: nginx sin privilegios (puerto 8080) con CSP, caché y proxy de fotos ──
FROM nginxinc/nginx-unprivileged:${NGINX_VERSION} AS prod
USER root
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
RUN chmod 644 /etc/nginx/snippets/security-headers.conf
USER 101
COPY --from=build --chown=101:101 /app/dist /usr/share/nginx/html
ENV IMAGE_PROVIDER=local UNSPLASH_ACCESS_KEY="" PEXELS_API_KEY=""
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
