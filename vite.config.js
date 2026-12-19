import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import chatHandler from './api/chat.js';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 32_768) {
        const err = new Error('Corpo da requisição muito grande.');
        err.statusCode = 413;
        reject(err);
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        const err = new Error('JSON inválido.');
        err.statusCode = 400;
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localApiPlugin() {
  return {
    name: 'local-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        try {
          req.body = await readJsonBody(req);
        } catch (err) {
          res.statusCode = err?.statusCode === 413 ? 413 : 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error:
                res.statusCode === 413
                  ? 'Mensagem muito grande. Reduza o texto e tente novamente.'
                  : 'Requisição inválida.',
            }),
          );
          return;
        }

        res.status = (statusCode) => {
          res.statusCode = statusCode;
          return res;
        };
        res.json = (payload) => {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(payload));
        };

        await chatHandler(req, res);
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  Object.assign(process.env, env);

  return {
    plugins: [
      react(),
      tailwindcss(),
      localApiPlugin(),
      VitePWA({
        // Atualiza automaticamente novos deploys no celular sem prender em cache antigo.
        registerType: 'autoUpdate',
        injectRegister: 'script-defer',
        manifest: {
          name: 'Morfos 3D — Atlas Anatômico',
          short_name: 'Morfos 3D',
          description: 'Atlas anatômico 3D interativo para estudo do corpo humano.',
          lang: 'pt-BR',
          id: '/',
          start_url: '/',
          display: 'standalone',
          background_color: '#0d0f13',
          theme_color: '#0d0f13',
          icons: [
            { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            {
              src: '/icons/icon-maskable-512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          // A casca do app e o decodificador Draco vão no precache; os modelos, não.
          globPatterns: ['**/*.{js,css,html,wasm,svg,webp}', 'icons/*.png', 'favicon.png'],
          globIgnores: ['og-preview.*'],
          skipWaiting: true,
          clientsClaim: true,
          cleanupOutdatedCaches: true,
          navigateFallbackDenylist: [/^\/api\//],
          runtimeCaching: [
            {
              urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.endsWith('.glb'),
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'morfos-models',
                // O índice de estruturas lê só um trecho do arquivo (Range).
                rangeRequests: true,
                cacheableResponse: { statuses: [200] },
              },
            },
          ],
        },
      }),
    ],
    build: {
      chunkSizeWarningLimit: 800,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'three-core',
                test: /node_modules[\\/]three[\\/]/,
                priority: 20,
              },
              {
                name: 'r3f-ecosystem',
                test: /node_modules[\\/](@react-three|three-stdlib)[\\/]/,
                priority: 15,
              },
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                priority: 10,
              },
            ],
          },
        },
      },
    },
  };
});
