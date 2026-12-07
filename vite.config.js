import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function attachBrevoMiddleware(middlewares, mode, root) {
  const env = loadEnv(mode, root, '')
  for (const [k, v] of Object.entries(env)) {
    if (k.startsWith('BREVO_') && !process.env[k]) {
      process.env[k] = v
    }
  }

  middlewares.use('/api/brevo-email', async (req, res, next) => {
    if (req.method !== 'POST' && req.method !== 'OPTIONS') {
      return next()
    }

    try {
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      req.body = Buffer.concat(chunks).toString('utf8')

      const wrappedRes = {
        setHeader: (k, v) => res.setHeader(k, v),
        status(code) {
          res.statusCode = code
          return wrappedRes
        },
        json(payload) {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(payload))
          return wrappedRes
        },
        end(data) {
          res.end(data)
          return wrappedRes
        },
      }

      const handlerUrl = pathToFileURL(path.resolve(root, 'api/brevo-email.js')).href
      const { default: handler } = await import(handlerUrl)
      await handler(req, wrappedRes)
    } catch (err) {
      res.statusCode = 500
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: err?.message || 'Local Brevo middleware error' }))
    }
  })
}

function localBrevoApi() {
  return {
    name: 'local-brevo-api',
    configureServer(server) {
      attachBrevoMiddleware(server.middlewares, server.config.mode, server.config.root)
    },
    configurePreviewServer(server) {
      attachBrevoMiddleware(server.middlewares, server.config.mode, server.config.root)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localBrevoApi()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (/node_modules[\\/](react|react-dom|scheduler|motion|motion-dom|motion-utils|framer-motion)[\\/]/.test(id)) {
            return 'vendor'
          }
        },
      },
    },
  },
})
