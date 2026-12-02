import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Desarrollo: replica lo que hace nginx en producción para las fotos de la web.
 *  - /config.js  → configuración en tiempo de ejecución (IMAGE_PROVIDER)
 *  - /api/images/unsplash|pexels → proxy que agrega el header Authorization (la clave nunca llega al navegador)
 * usePolling: necesario para el hot-reload con volúmenes bind-mount de Docker en Windows/macOS.
 */
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };
  const provider = env.IMAGE_PROVIDER || 'local';
  const proxy = (target, rewrite, headers) => ({ target, changeOrigin: true, secure: true, rewrite: (p) => p.replace(rewrite, ''), headers });
  return {
    plugins: [
      react(),
      {
        name: 'runtime-config',
        configureServer(server) {
          server.middlewares.use('/config.js', (_req, res) => {
            res.setHeader('Content-Type', 'application/javascript');
            res.end(`window.__CONFIG__ = ${JSON.stringify({ imageProvider: provider })};`);
          });
        },
      },
    ],
    server: {
      host: true, port: 5173, watch: { usePolling: true, interval: 300 },
      proxy: {
        '/api/images/unsplash': proxy('https://api.unsplash.com', /^\/api\/images\/unsplash/, { Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY || ''}`, 'Accept-Version': 'v1' }),
        '/api/images/pexels': proxy('https://api.pexels.com', /^\/api\/images\/pexels/, { Authorization: env.PEXELS_API_KEY || '' }),
      },
    },
    preview: { host: true, port: 4173 },
    test: { environment: 'jsdom', globals: true, setupFiles: ['./tests/setup.js'], include: ['tests/**/*.test.{js,jsx}'], testTimeout: 20000 },
  };
});
