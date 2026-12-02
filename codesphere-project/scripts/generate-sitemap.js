import { mkdir, writeFile } from 'node:fs/promises'
import { articles, categories, projects } from '../src/data/articles.js'

const siteUrl = process.env.SITE_URL

if (!siteUrl) {
  throw new Error('Set SITE_URL to the deployed site origin before generating a sitemap.')
}

let siteOrigin
try {
  const parsedUrl = new URL(siteUrl)
  if (!['http:', 'https:'].includes(parsedUrl.protocol) || parsedUrl.pathname !== '/' || parsedUrl.search || parsedUrl.hash) {
    throw new Error('SITE_URL must be an http(s) origin, for example https://your-deployed-host.')
  }
  siteOrigin = parsedUrl.origin
} catch (error) {
  throw new Error(`Invalid SITE_URL: ${error.message}`)
}

const routes = new Set([
  '/',
  '/tutorials',
  '/projects',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/disclaimer',
  ...categories.map(category => `/category/${category.slug}`),
  ...articles.map(article => `/article/${article.slug}`),
  ...projects.map(project => `/projects/${project.slug}`),
])

const escapeXml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const entries = [...routes].sort().map(route => `  <url><loc>${escapeXml(new URL(route, siteOrigin).href)}</loc></url>`).join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
const robots = `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`

await mkdir(new URL('../public/', import.meta.url), { recursive: true })
await writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemap, 'utf8')
await writeFile(new URL('../public/robots.txt', import.meta.url), robots, 'utf8')
console.log(`Generated sitemap.xml and robots.txt for ${siteOrigin}`)
