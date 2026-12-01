/**
 * Note titles and headings for the jump-to-section palette, prerendered to /notes/index.json
 * and fetched only when the palette opens, so the home page stays light.
 */
export default defineEventHandler(async (event) => {
  const [notes, sections] = await Promise.all([
    queryCollection(event, 'notes').where('draft', '=', false).select('path', 'title', 'chapter').order('date', 'DESC').all(),
    queryCollectionSearchSections(event, 'notes', { ignoredTags: ['pre', 'code'] })
  ])
  const published = new Set(notes.map(n => n.path))
  return {
    notes: notes.map(n => ({ path: n.path, title: n.title, chapter: n.chapter })),
    headings: sections
      .filter(s => s.level > 1 && published.has(s.id.split('#')[0]!))
      .map(s => ({ path: s.id, title: s.title, note: s.titles[0] ?? '' }))
  }
})
