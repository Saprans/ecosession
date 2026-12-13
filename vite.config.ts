import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { handleEcoRequest } from './api/eco.ts';

function ecoLocalApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'eco-local-api',
    apply: 'serve',
    configureServer(server) {
      // Populate server-side env vars from .env.local without exposing them to client
      for (const key of ['SUPABASE_URL', 'SUPABASE_PUBLISHABLE_KEY', 'ECO_RPC_SECRET']) {
        if (!process.env[key] && env[key]) {
          process.env[key] = env[key];
        }
      }
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) {
          return next();
        }
        try {
          const chunks: Buffer[] = [];
          for await (const chunk of req) {
            chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
          }
          const rawBody = chunks.length > 0 ? Buffer.concat(chunks) : undefined;
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) {
            if (typeof v === 'string') headers.set(k, v);
            else if (Array.isArray(v)) headers.set(k, v.join(', '));
          }
          const origin = `http://${req.headers.host || 'localhost:3000'}`;
          const method = (req.method || 'GET').toUpperCase();
          const webReq = new Request(`${origin}${req.url}`, {
            method,
            headers,
            body: method === 'GET' || method === 'HEAD' ? undefined : rawBody,
          });
          const webRes = await handleEcoRequest(webReq);
          res.statusCode = webRes.status;
          const setCookies = typeof webRes.headers.getSetCookie === 'function'
            ? webRes.headers.getSetCookie()
            : [];
          webRes.headers.forEach((value, key) => {
            if (key.toLowerCase() !== 'set-cookie') {
              res.setHeader(key, value);
            }
          });
          if (setCookies.length > 0) {
            res.setHeader('Set-Cookie', setCookies);
          }
          const ab = await webRes.arrayBuffer();
          res.end(Buffer.from(ab));
        } catch (err) {
          console.error('[eco-local-api] middleware error:', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: false, reason: 'local_middleware_error' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const rootDir = import.meta.dirname ?? path.resolve('.');
  const env = loadEnv(mode, rootDir, '');

  const buildId =
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.VERCEL_DEPLOYMENT_ID ||
    'local-dev';

  return {
    base: process.env.GITHUB_ACTIONS ? './' : '/',
    define: {
      __APP_BUILD_ID__: JSON.stringify(buildId),
    },
    plugins: [
      react(),
      tailwindcss(),
      ecoLocalApiPlugin(env),
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': rootDir,
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'framer-motion', 'lucide-react'],
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
