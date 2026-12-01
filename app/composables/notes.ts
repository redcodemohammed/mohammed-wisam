import type { NotesCollectionItem } from '@nuxt/content'

/** The fields the list, the sidebar and the home page need (no body). */
export type NoteSummary = Pick<NotesCollectionItem, 'path' | 'title' | 'description' | 'date' | 'chapter' | 'series' | 'part' | 'tags'>

/** Every published note, newest first. Drafts only show in `nuxt dev`. */
export const useNotes = () =>
  useAsyncData('notes-list', () => {
    const query = queryCollection('notes')
      .select('path', 'title', 'description', 'date', 'chapter', 'series', 'part', 'tags')
      .order('date', 'DESC')
    return (import.meta.dev ? query : query.where('draft', '=', false)).all() as Promise<NoteSummary[]>
  }, { default: () => [] as NoteSummary[] })

/** Group notes into sidebar chapters; the chapter with the newest note comes first. */
export const groupByChapter = (notes: NoteSummary[]) => {
  const chapters = new Map<string, NoteSummary[]>()
  for (const note of notes) {
    if (!chapters.has(note.chapter)) chapters.set(note.chapter, [])
    chapters.get(note.chapter)!.push(note)
  }
  return [...chapters].map(([title, items]) => ({ title, notes: items }))
}

export const formatNoteDate = (date: string, style: 'long' | 'short' = 'long') =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })

/** Rough reading time from the rendered body, at ~220 words a minute; code blocks are skipped. */
export const readingMinutes = (body: unknown) => {
  let words = 0
  const walk = (node: unknown) => {
    if (typeof node === 'string') {
      words += node.split(/\s+/).filter(Boolean).length
    } else if (Array.isArray(node)) {
      if (node[0] === 'pre') return
      node.slice(typeof node[0] === 'string' ? 2 : 0).forEach(walk)
    }
  }
  walk((body as { value?: unknown[] })?.value ?? [])
  return Math.max(1, Math.round(words / 220))
}
