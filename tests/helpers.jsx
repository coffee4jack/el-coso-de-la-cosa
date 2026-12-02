import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../src/App';
import { UIProvider } from '../src/components/overlays';

/** Monta la aplicación completa en una ruta (misma composición que src/main.jsx). */
export const renderAt = (path = '/resumen') =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <UIProvider><App /></UIProvider>
    </MemoryRouter>
  );
