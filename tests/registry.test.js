import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { SCREENS, MENU, byId } from '../src/screens';
import { P } from '../src/components/icons';
import { pic } from '../src/lib/photos';
import { L, N, initials, signed } from '../src/lib/format';

describe('Registro de pantallas (src/screens.js)', () => {
  it('tiene las 37 pantallas del prototipo', () => expect(SCREENS).toHaveLength(37));
  it('ids y rutas son únicos', () => {
    expect(new Set(SCREENS.map((s) => s.id)).size).toBe(SCREENS.length);
    expect(new Set(SCREENS.map((s) => s.path)).size).toBe(SCREENS.length);
  });
  it('las rutas son slugs válidos (minúsculas, números y guiones)', () => {
    SCREENS.forEach((s) => expect(s.path, s.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/));
  });
  it('todos los íconos del menú existen', () => SCREENS.forEach((s) => expect(P[s.icon], `${s.id}: ${s.icon}`).toBeTruthy()));
  it('los requisitos tienen formato RF-XXX-000 / RNF-000', () => {
    SCREENS.forEach((s) => s.reqs.forEach((r) => expect(r, s.id).toMatch(/^(RF-[A-Z]+-\d{3}|RNF-\d{3})$/)));
  });
  it('cada pantalla cubre al menos un requisito', () => SCREENS.forEach((s) => expect(s.reqs.length, s.id).toBeGreaterThan(0)));
  it('cada componente de pantalla existe en disco', () => {
    const src = readFileSync('src/screens.js', 'utf8');
    const files = [...src.matchAll(/import\('\.\/(pages\/[^']+)'\)/g)].map((m) => m[1]);
    expect(files).toHaveLength(SCREENS.length);
    files.forEach((f) => expect(existsSync('src/' + f), f).toBe(true));
  });
  it('el menú conserva el orden y los grupos del prototipo', () => {
    expect(MENU.map((g) => g.group)).toEqual([null, 'Operaciones', 'Red comercial', 'Catálogo', 'Finanzas', 'Marketing', 'Publicidad', 'Diseño y contenido', 'Clientes y repartidores', 'Analítica', 'Configuración', 'Seguridad y auditoría']);
    expect(byId.aprobaciones.badge).toBe(3);
  });
});

describe('Recursos', () => {
  it('las 12 fotos locales existen en public/img', () => {
    ['burger', 'chicken', 'wings', 'wrap', 'sushi', 'pizza', 'tacos', 'ramen', 'combo', 'pastries', 'cocktail', 'dessert']
      .forEach((k) => expect(existsSync(`public/img/${k}.jpg`) && pic(k), k).toBeTruthy());
  });
  it('una clave desconocida no rompe (devuelve null)', () => expect(pic('no-existe')).toBeNull());
  it('favicon presente', () => expect(existsSync('public/favicon.svg')).toBe(true));
});

describe('Formato', () => {
  it('L() usa moneda hondureña con 2 decimales', () => expect(L(1234.5).replace(/\s/g, ' ')).toMatch(/^L 1[.,\s]?234[.,]50$/));
  it('signed() antepone el signo', () => { expect(signed(-30)).toMatch(/^- L 30/); expect(signed(30)).toMatch(/^L 30/); });
  it('N() y initials()', () => { expect(N(1284)).toMatch(/1.?284/); expect(initials('Carlos Martínez')).toBe('CM'); });
});
