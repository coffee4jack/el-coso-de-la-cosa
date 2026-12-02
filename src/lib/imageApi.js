/**
 * Fotos desde la web (Unsplash o Pexels) con respaldo local (public/img).
 *
 * Seguridad: el navegador NUNCA envía la clave del proveedor. Llama a rutas del mismo origen
 * (/api/images/unsplash/… y /api/images/pexels/…) y el proxy (nginx en producción, Vite en desarrollo)
 * agrega el header `Authorization`. Todos los headers están documentados en docs/API-HEADERS.md.
 */
import { pic } from './photos';

export const IMAGE_QUERIES = {
  burger: 'smash burger', chicken: 'fried chicken', wings: 'chicken wings', wrap: 'chicken wrap', sushi: 'sushi rolls', pizza: 'pizza',
  tacos: 'tacos', ramen: 'ramen bowl', combo: 'food delivery bag', pastries: 'bakery pastries', cocktail: 'craft cocktail', dessert: 'dessert cake',
};

const enc = encodeURIComponent;
export const PROVIDERS = {
  unsplash: {
    base: '/api/images/unsplash',
    path: (q) => `/search/photos?query=${enc(q)}&per_page=1&orientation=squarish&content_filter=high`,
    headers: { Accept: 'application/json', 'Accept-Version': 'v1' },
    parse: (j) => { const p = j?.results?.[0]; return p ? { src: p.urls.small, credit: p.user?.name, creditUrl: p.links?.html } : null; },
  },
  pexels: {
    base: '/api/images/pexels',
    path: (q) => `/v1/search?query=${enc(q)}&per_page=1&size=small`,
    headers: { Accept: 'application/json' },
    parse: (j) => { const p = j?.photos?.[0]; return p ? { src: p.src.medium, credit: p.photographer, creditUrl: p.url } : null; },
  },
};

/** Request que hace el navegador (sin credenciales). Función pura: se prueba en tests/images.test.js */
export function buildRequest(provider, key) {
  const p = PROVIDERS[provider];
  const q = IMAGE_QUERIES[key];
  if (!p || !q) return null;
  return { url: p.base + p.path(q), headers: { ...p.headers } };
}

export const getProvider = () => (typeof window !== 'undefined' && window.__CONFIG__?.imageProvider) || 'local';

let breakerOpen = false; // se abre al agotar el límite de peticiones (X-Ratelimit-Remaining ≤ 1 o HTTP 429)
const inflight = new Map();
export const resetImageApi = () => { breakerOpen = false; inflight.clear(); };

export async function fetchRemotePhoto(key, { provider = getProvider(), fetchImpl = globalThis.fetch, storage = globalThis.sessionStorage, timeout = 6000 } = {}) {
  const req = buildRequest(provider, key);
  if (!req) return null;
  const ck = `photo:${provider}:${key}`;
  try { const hit = storage?.getItem(ck); if (hit) return JSON.parse(hit); } catch { /* storage no disponible */ }
  if (breakerOpen) return null;
  if (inflight.has(ck)) return inflight.get(ck);

  const job = (async () => {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), timeout);
    try {
      const res = await fetchImpl(req.url, { headers: req.headers, signal: ctl.signal });
      const remaining = Number(res.headers?.get?.('x-ratelimit-remaining'));
      if (res.status === 429 || (Number.isFinite(remaining) && res.headers.get('x-ratelimit-remaining') !== null && remaining <= 1)) breakerOpen = true;
      if (!res.ok) return null;
      const photo = PROVIDERS[provider].parse(await res.json());
      if (photo) { try { storage?.setItem(ck, JSON.stringify(photo)); } catch { /* cuota llena */ } }
      return photo;
    } catch { return null; } finally { clearTimeout(timer); inflight.delete(ck); }
  })();
  inflight.set(ck, job);
  return job;
}

export const localPhoto = pic;
