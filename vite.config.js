import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path';

// Match Vite `base` / `VITE_BASE_PATH` when the app is served under a subpath; default is "/".
const base = process.env.VITE_BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  logLevel: 'info',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 5173,
    host: '127.0.0.1',
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5174",
        changeOrigin: true,
        ws: true,
        timeout: 30000,
        proxyTimeout: 30000,
        onError: (err, req, res) => {
          console.error("[Vite proxy error]", err.message);
          res.status(503).json({ error: "API server unavailable", message: err.message });
        },
        onProxyRes: (proxyRes, req, res) => {
          proxyRes.headers["Cache-Control"] = "no-cache";
        },
      },
    },
  },
});
