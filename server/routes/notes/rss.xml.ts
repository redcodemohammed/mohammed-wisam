import { profile } from '~~/app/data/portfolio'

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** RSS 2.0 feed of published notes, prerendered to /notes/rss.xml. */
export default defineEventHandler(async (event) => {
  const notes = await queryCollection(event, 'notes')
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all()

  const site = profile.website.replace(/\/$/, '')
  const items = notes.map(note => `
    <item>
      <title>${escape(note.title)}</title>
      <link>${site}${note.path}</link>
      <guid isPermaLink="true">${site}${note.path}</guid>
      <pubDate>${new Date(`${note.date}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(note.description)}</description>
      <category>${escape(note.chapter)}</category>${note.tags.map(t => `
      <category>${escape(t)}</category>`).join('')}
    </item>`).join('')

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Notes · ${escape(profile.name)}</title>
    <link>${site}/notes</link>
    <atom:link href="${site}/notes/rss.xml" rel="self" type="application/rss+xml" />
    <description>Notes on Rust, backend systems and shipping software, by ${escape(profile.name)}.</description>
    <language>en</language>${notes[0] ? `
    <lastBuildDate>${new Date(`${notes[0].date}T00:00:00Z`).toUTCString()}</lastBuildDate>` : ''}${items}
  </channel>
</rss>
`
})
