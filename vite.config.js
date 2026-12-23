import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { renderPage, renderSitemap } from './scripts/render-html.js'
import { PAGES } from './src/data/site.js'

const fromRoot = (file) => fileURLToPath(new URL(file, import.meta.url))

const FILE_BY_PATH = Object.fromEntries(
  PAGES.filter((page) => page.path !== '/').map((page) => [page.path, `/${page.file}.html`]),
)

function rewriteCleanUrls(req, _res, next) {
  const [pathname] = req.url.split('?')
  const cleanPath = pathname.replace(/\/$/, '') || '/'
  const file = FILE_BY_PATH[cleanPath]
  if (file) req.url = file + req.url.slice(pathname.length)
  next()
}

// Keep the two Latin fonts in the shared, cacheable stylesheet so the
// browser has their metrics before laying out the first frame.
function inlineFonts() {
  return {
    name: 'inline-portfolio-fonts',
    enforce: 'pre',
    transform(source, id) {
      if (!id.split('?')[0].endsWith('/src/index.css')) return
      return source.replace(
        /url\('(\/node_modules\/@fontsource-variable\/[\w/-]+\.woff2)'\)/g,
        (_, path) => {
          const file = fromRoot('.' + path)
          this.addWatchFile(file)
          const data = readFileSync(file, 'base64')
          return "url('data:font/woff2;base64," + data + "')"
        },
      )
    },
  }
}

function htmlPages() {
  return {
    name: 'html-pages',
    apply: (_config, { isSsrBuild }) => !isSsrBuild,

    config() {
      const input = {}
      for (const page of PAGES) {
        input[page.file] = fromRoot(`./${page.file}.html`)
        writeFileSync(input[page.file], renderPage(page))
      }
      return { build: { rollupOptions: { input } } }
    },

    async transformIndexHtml(html, { server, filename }) {
      if (!server) return html
      const page = PAGES.find(({ file }) => filename.replaceAll('\\', '/').endsWith('/' + file + '.html'))
      if (!page) return html
      const { render } = await server.ssrLoadModule('/src/entry-server.jsx')
      return html.replace('<!--app-html-->', () => render(page.id))
    },

    configureServer(server) {
      server.middlewares.use(rewriteCleanUrls)
      server.middlewares.use('/sitemap.xml', (_req, res) => {
        res.setHeader('Content-Type', 'application/xml; charset=utf-8')
        res.end(renderSitemap())
      })
    },

    configurePreviewServer(server) {
      server.middlewares.use(rewriteCleanUrls)
    },

    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() })
    },
  }
}

export default defineConfig({
  appType: 'mpa',
  plugins: [inlineFonts(), react(), htmlPages()],
})