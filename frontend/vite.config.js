import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import http from 'node:http'

function esp32RelayPlugin() {
  return {
    name: 'esp32-relay-middleware',
    configureServer(server) {
      server.middlewares.use('/esp32-proxy', (req, res) => {
        try {
          const reqUrl = new URL(req.url, 'http://127.0.0.1:5173');
          let target = reqUrl.searchParams.get('url');
          if (!target) {
            res.statusCode = 400;
            res.end('Missing target URL');
            return;
          }
          if (!target.startsWith('http://') && !target.startsWith('https://')) {
            target = `http://${target}`;
          }

          const proxyReq = http.get(target, { timeout: 4000 }, (proxyRes) => {
            if (!res.headersSent) {
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
              res.setHeader('Content-Type', proxyRes.headers['content-type'] || 'image/jpeg');
              res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
            }
            proxyRes.pipe(res);
          });

          proxyReq.on('error', (err) => {
            if (!res.headersSent) {
              res.statusCode = 502;
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.end(`Proxy error: ${err.message}`);
            }
          });

          proxyReq.on('timeout', () => {
            proxyReq.destroy();
            if (!res.headersSent) {
              res.statusCode = 504;
              res.setHeader('Access-Control-Allow-Origin', '*');
              res.end('ESP32 connection timed out');
            }
          });
        } catch (e) {
          if (!res.headersSent) {
            res.statusCode = 500;
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.end(e.message);
          }
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    esp32RelayPlugin(),
  ],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
