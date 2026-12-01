import { profile } from '~~/app/data/portfolio'

/** sitemap.xml with the home page, the notes index and every published note. */
export default defineEventHandler(async (event) => {
  const notes = await queryCollection(event, 'notes').where('draft', '=', false).select('path', 'date').all()
  const site = profile.website.replace(/\/$/, '')
  const urls = [
    { loc: `${site}/` },
    { loc: `${site}/notes` },
    ...notes.map(n => ({ loc: `${site}${n.path}`, lastmod: n.date }))
  ]
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
})
