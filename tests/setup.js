import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { cleanup, configure } from '@testing-library/react';

// Las pantallas se cargan con import() diferido: la primera transformación de cada módulo puede tardar más de 1 s.
configure({ asyncUtilTimeout: 5000 });

// jsdom no implementa estas APIs que sí existen en los navegadores.
Element.prototype.scrollTo = Element.prototype.scrollTo || (() => {});
window.scrollTo = () => {};
window.matchMedia = window.matchMedia || ((q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));

afterEach(() => { cleanup(); vi.restoreAllMocks(); });
