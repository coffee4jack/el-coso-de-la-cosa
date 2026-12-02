import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildRequest, fetchRemotePhoto, IMAGE_QUERIES, resetImageApi } from '../src/lib/imageApi';

const mem = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const resp = (body, { status = 200, headers = {} } = {}) => ({ ok: status < 400, status, headers: { get: (h) => headers[h.toLowerCase()] ?? null }, json: async () => body });
const UNSPLASH = { results: [{ urls: { small: 'https://images.unsplash.com/photo-1?w=400' }, user: { name: 'Ana' }, links: { html: 'https://unsplash.com/photos/1' } }] };
const PEXELS = { photos: [{ src: { medium: 'https://images.pexels.com/photos/1/p.jpeg' }, photographer: 'Luis', url: 'https://www.pexels.com/photo/1/' }] };

beforeEach(() => resetImageApi());

describe('buildRequest (headers que envía el navegador)', () => {
  it('Unsplash: ruta del proxy, Accept-Version v1 y SIN Authorization', () => {
    const r = buildRequest('unsplash', 'burger');
    expect(r.url).toBe('/api/images/unsplash/search/photos?query=smash%20burger&per_page=1&orientation=squarish&content_filter=high');
    expect(r.headers).toEqual({ Accept: 'application/json', 'Accept-Version': 'v1' });
    expect(Object.keys(r.headers).map((h) => h.toLowerCase())).not.toContain('authorization');
  });
  it('Pexels: ruta del proxy y SIN Authorization', () => {
    const r = buildRequest('pexels', 'sushi');
    expect(r.url).toBe('/api/images/pexels/v1/search?query=sushi%20rolls&per_page=1&size=small');
    expect(Object.keys(r.headers).map((h) => h.toLowerCase())).not.toContain('authorization');
  });
  it('proveedor o clave desconocidos → null', () => { expect(buildRequest('flickr', 'burger')).toBeNull(); expect(buildRequest('unsplash', 'x')).toBeNull(); });
  it('las 12 fotos tienen consulta de búsqueda', () => expect(Object.keys(IMAGE_QUERIES)).toHaveLength(12));
});

describe('fetchRemotePhoto', () => {
  it('devuelve src y crédito del fotógrafo (Unsplash y Pexels)', async () => {
    const u = await fetchRemotePhoto('burger', { provider: 'unsplash', fetchImpl: vi.fn(async () => resp(UNSPLASH)), storage: mem() });
    expect(u).toEqual({ src: 'https://images.unsplash.com/photo-1?w=400', credit: 'Ana', creditUrl: 'https://unsplash.com/photos/1' });
    const p = await fetchRemotePhoto('sushi', { provider: 'pexels', fetchImpl: vi.fn(async () => resp(PEXELS)), storage: mem() });
    expect(p.credit).toBe('Luis');
  });
  it('cachea en sessionStorage: la segunda llamada no usa la red', async () => {
    const f = vi.fn(async () => resp(UNSPLASH)); const storage = mem();
    await fetchRemotePhoto('pizza', { provider: 'unsplash', fetchImpl: f, storage });
    await fetchRemotePhoto('pizza', { provider: 'unsplash', fetchImpl: f, storage });
    expect(f).toHaveBeenCalledTimes(1);
  });
  it('deduplica peticiones simultáneas de la misma foto', async () => {
    const f = vi.fn(async () => resp(UNSPLASH));
    await Promise.all([1, 2, 3].map(() => fetchRemotePhoto('tacos', { provider: 'unsplash', fetchImpl: f, storage: mem() })));
    expect(f).toHaveBeenCalledTimes(1);
  });
  it('X-Ratelimit-Remaining ≤ 1 abre el cortafuegos: no hay más peticiones', async () => {
    const f = vi.fn(async () => resp(UNSPLASH, { headers: { 'x-ratelimit-remaining': '1' } }));
    expect(await fetchRemotePhoto('ramen', { provider: 'unsplash', fetchImpl: f, storage: mem() })).not.toBeNull();
    expect(await fetchRemotePhoto('wings', { provider: 'unsplash', fetchImpl: f, storage: mem() })).toBeNull();
    expect(f).toHaveBeenCalledTimes(1);
  });
  it('HTTP 429 abre el cortafuegos', async () => {
    const f = vi.fn(async () => resp({}, { status: 429 }));
    expect(await fetchRemotePhoto('wrap', { provider: 'pexels', fetchImpl: f, storage: mem() })).toBeNull();
    expect(await fetchRemotePhoto('combo', { provider: 'pexels', fetchImpl: f, storage: mem() })).toBeNull();
    expect(f).toHaveBeenCalledTimes(1);
  });
  it('error de red o respuesta vacía → null (la UI usa la foto local)', async () => {
    expect(await fetchRemotePhoto('dessert', { provider: 'unsplash', fetchImpl: vi.fn(async () => { throw new Error('offline'); }), storage: mem() })).toBeNull();
    expect(await fetchRemotePhoto('cocktail', { provider: 'unsplash', fetchImpl: vi.fn(async () => resp({ results: [] })), storage: mem() })).toBeNull();
  });
});
