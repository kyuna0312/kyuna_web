import { site, locales } from '../lib/site'
import { sql, ensureSchema } from '../lib/db'
import { caseStudyKeys } from '../lib/case-studies'

const staticPaths = ['/', '/projects', '/posts', '/contact']

// '/' + 'jp' -> '/jp'; '/projects' + 'en' -> '/projects' (en is the default, unprefixed).
const localized = (path, code) =>
  code === 'en' ? path : `/${code}${path === '/' ? '' : path}`

export const sitemapXml = paths => {
  const urls = paths.flatMap(path =>
    locales.map(({ code }) => {
      const alternates = locales
        .map(
          alt =>
            `<xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${site.url}${localized(path, alt.code)}"/>`
        )
        .join('')
      return `<url><loc>${site.url}${localized(path, code)}</loc>${alternates}</url>`
    })
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`
}

export async function getServerSideProps({ res }) {
  let postPaths = []
  try {
    await ensureSchema()
    const { rows } = await sql`SELECT id FROM posts ORDER BY created_at DESC`
    postPaths = rows.map(r => `/posts/${r.id}`)
  } catch {
    // No database (local build): the sitemap lists the static pages only.
  }
  res.setHeader('Content-Type', 'application/xml')
  res.setHeader(
    'Cache-Control',
    'public, s-maxage=3600, stale-while-revalidate=86400'
  )
  res.write(
    sitemapXml([
      ...staticPaths,
      ...caseStudyKeys.map(key => `/projects/${key}`),
      ...postPaths
    ])
  )
  res.end()
  return { props: {} }
}

const Sitemap = () => null
export default Sitemap
