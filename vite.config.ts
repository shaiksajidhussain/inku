import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

// The site URL lives in src/config/site.ts (single source of truth). This plugin injects it into index.html
// (canonical / Open Graph) and generates sitemap.xml and robots.txt at build time.
const ROUTES = ['/', '/install', '/privacy', '/support']
function siteMeta(): Plugin {
  const url = (/url:\s*'([^']+)'/.exec(readFileSync('src/config/site.ts', 'utf8'))?.[1] ?? '').replace(/\/$/, '')
  return {
    name: 'inku-site-meta',
    transformIndexHtml: html => html.replace(/__SITE_URL__/g, url),
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map(r => `  <url><loc>${url}${r}</loc></url>`).join('\n')}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n` })
    },
  }
}

// Static build (dist/) for Vercel or any static host.
export default defineConfig({
  plugins: [react(), siteMeta()],
  base: '/',
  build: { target: 'es2020', cssCodeSplit: true },
})
