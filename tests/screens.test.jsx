import { screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SCREENS } from '../src/screens';
import { renderAt } from './helpers';

let errors;
beforeEach(() => { errors = vi.spyOn(console, 'error').mockImplementation(() => {}); vi.spyOn(console, 'warn').mockImplementation(() => {}); });
afterEach(() => vi.useRealTimers());

const accessibleName = (el) =>
  (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || '').trim() ||
  (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent?.trim()) || '';

describe.each(SCREENS.map((s) => [s.title, s]))('Pantalla «%s»', (_t, s) => {
  it('se renderiza sin errores ni advertencias de React (llaves, props, hooks)', async () => {
    renderAt('/' + s.path);
    const h1 = await screen.findByRole('heading', { level: 1 });
    expect(h1.textContent.length).toBeGreaterThan(2);
    expect(errors, errors.mock.calls.map((c) => String(c[0]).slice(0, 160)).join('\n')).not.toHaveBeenCalled();
  });

  it('muestra los requisitos que cubre', async () => {
    renderAt('/' + s.path);
    await screen.findByRole('heading', { level: 1 });
    s.reqs.forEach((r) => expect(screen.getByText(r)).toBeInTheDocument());
  });

  it('accesibilidad básica: botones, campos e imágenes con nombre', async () => {
    renderAt('/' + s.path);
    await screen.findByRole('heading', { level: 1 });
    const main = document.getElementById('main');
    const noName = [...main.querySelectorAll('button')].filter((b) => !accessibleName(b)).map((b) => b.outerHTML.slice(0, 90));
    expect(noName, 'botones sin nombre accesible').toEqual([]);
    const fields = [...main.querySelectorAll('input:not([type=range]), textarea, select')]
      .filter((i) => !i.getAttribute('aria-label') && !i.closest('label')?.textContent?.trim() && !i.getAttribute('placeholder'))
      .map((i) => i.outerHTML.slice(0, 90));
    expect(fields, 'campos sin etiqueta').toEqual([]);
    const ranges = [...main.querySelectorAll('input[type=range]')].filter((i) => !i.getAttribute('aria-label'));
    expect(ranges).toHaveLength(0);
    [...main.querySelectorAll('img')].forEach((img) => expect(img.hasAttribute('alt'), 'img sin alt').toBe(true));
    expect(within(main).queryAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});

describe('Rutas', () => {
  it('la raíz redirige al resumen ejecutivo', async () => {
    renderAt('/');
    expect(await screen.findByRole('heading', { level: 1, name: /Buenos días, Andrea/ })).toBeInTheDocument();
  });
  it('una ruta inexistente muestra la página 404', async () => {
    renderAt('/no-existe');
    expect(await screen.findByRole('heading', { level: 1, name: /Página no encontrada/ })).toBeInTheDocument();
  });
  it('el menú lateral enlaza las 37 pantallas', async () => {
    renderAt('/resumen');
    await screen.findByRole('heading', { level: 1 });
    const nav = screen.getAllByRole('navigation', { name: 'Menú principal' })[0];
    expect(within(nav).getAllByRole('link')).toHaveLength(SCREENS.length);
  });
});
