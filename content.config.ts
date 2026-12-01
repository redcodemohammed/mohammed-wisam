import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    notes: defineCollection({
      type: 'page',
      source: 'notes/*.md',
      schema: z.object({
        /** One or two sentences, used for the list, link previews and RSS. */
        description: z.string(),
        /** Publish date, YYYY-MM-DD. Notes are listed newest first. */
        date: z.string(),
        /** Sidebar group, e.g. "Rust in production". */
        chapter: z.string(),
        /** Optional series: notes sharing a series title are linked as parts, ordered by `part`. */
        series: z.string().optional(),
        part: z.number().optional(),
        /** Optional YouTube video id (the part after `v=`) to embed above the note. */
        youtube: z.string().optional(),
        /** Optional link to the LinkedIn post that shares this note. */
        linkedin: z.string().optional(),
        tags: z.array(z.string()).default([]),
        /** Drafts render in `nuxt dev` but are left out of the build, the list and the feed. */
        draft: z.boolean().default(false)
      })
    })
  }
})
