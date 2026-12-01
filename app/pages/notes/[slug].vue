<script setup lang="ts">
import { profile, sourceRepo } from '~/data/portfolio'

const route = useRoute()
const path = computed(() => route.path.replace(/\/$/, ''))

const { data: note } = await useAsyncData(`note-${path.value}`, () =>
  queryCollection('notes').path(path.value).first()
)
if (!note.value || (note.value.draft && !import.meta.dev)) {
  throw createError({ statusCode: 404, statusMessage: 'Note not found', fatal: true })
}

const { data: notes } = await useNotes()

// Older / newer note by date, mdBook-style prev and next.
const index = computed(() => notes.value.findIndex(n => n.path === path.value))
const newer = computed(() => (index.value > 0 ? notes.value[index.value - 1] : undefined))
const older = computed(() => (index.value >= 0 ? notes.value[index.value + 1] : undefined))

// The other parts of this note's series, in order.
const series = computed(() => {
  const name = note.value?.series
  if (!name) return []
  return notes.value
    .filter(n => n.series === name)
    .sort((a, b) => (a.part ?? 0) - (b.part ?? 0) || a.date.localeCompare(b.date))
})

const minutes = computed(() => readingMinutes(note.value?.body))
const toc = computed(() => note.value?.body?.toc?.links ?? [])

const url = computed(() => new URL(path.value, profile.website).href)
const sourceUrl = computed(() => `${sourceRepo}/content/notes/${note.value?.stem?.split('/').pop()}.md`)
const shareOnLinkedIn = computed(() => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url.value)}`)

const n = note.value!
const title = `${n.title} · ${profile.name}`
defineOgImage('Note', { title: n.title, chapter: n.chapter, date: formatNoteDate(n.date) }, { alt: n.title })
useSeoMeta({
  title,
  description: n.description,
  author: profile.name,
  ogTitle: n.title,
  ogDescription: n.description,
  ogType: 'article',
  ogUrl: url.value,
  ogSiteName: profile.name,
  articlePublishedTime: n.date,
  articleSection: n.chapter,
  articleTag: n.tags,
  twitterCard: 'summary_large_image',
  twitterTitle: n.title,
  twitterDescription: n.description,
  robots: n.draft ? 'noindex' : undefined
})
useHead({
  link: [
    { rel: 'canonical', href: url.value },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Notes RSS feed', href: '/notes/rss.xml' }
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: n.title,
      description: n.description,
      datePublished: n.date,
      url: url.value,
      author: { '@type': 'Person', name: profile.name, url: profile.website }
    })
  }]
})
</script>

<template>
  <NotesLayout>
    <div v-if="note" class="flex gap-12">
      <main class="flex-1 min-w-0 max-w-3xl">
        <article>
          <header class="mb-10">
            <div class="flex items-center gap-3.5 font-mono text-sm">
              <span class="text-syn-field">
                <NuxtLink to="/notes" class="text-syn-keyword hover:text-accent-300">notes</NuxtLink><span class="text-syn-punct">::</span>{{ note.chapter }}
              </span>
              <span aria-hidden="true" class="h-px flex-1 bg-gradient-to-r from-accent-700/50 via-white/5 to-transparent" />
              <a
                :href="sourceUrl"
                target="_blank"
                rel="noopener"
                class="text-[13px] text-dim hover:text-accent-300 transition-colors"
                aria-label="View the Markdown source of this note on GitHub"
              >source</a>
            </div>
            <h1 class="mt-4 font-display font-semibold text-3xl md:text-[2.6rem] leading-tight tracking-[-0.01em] text-stone-50">{{ note.title }}</h1>
            <p class="mt-3 font-serif text-xl text-muted">{{ note.description }}</p>
            <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-muted">
              <time :datetime="note.date" class="tabular-nums">{{ formatNoteDate(note.date) }}</time>
              <span aria-hidden="true" class="text-line">/</span>
              <span>{{ minutes }} min read</span>
              <span v-for="tag in note.tags" :key="tag" class="rounded border border-line px-1.5 text-dim">#{{ tag }}</span>
              <span v-if="note.draft" class="rounded border border-rustc-error/60 px-1.5 text-rustc-error">draft</span>
            </div>
          </header>

          <nav v-if="series.length > 1" aria-label="Series" class="mb-10 rounded-xl border border-line bg-panel p-5">
            <div class="font-mono text-[13px] text-dim">
              Series: <span class="text-syn-type">{{ note.series }}</span>
            </div>
            <ol class="mt-3 flex flex-col gap-1.5">
              <li v-for="(part, i) in series" :key="part.path" class="flex gap-3 text-[15px]">
                <span class="font-mono text-dim tabular-nums">{{ part.part ?? i + 1 }}.</span>
                <span v-if="part.path === note.path" class="text-accent-300" aria-current="page">{{ part.title }}</span>
                <NuxtLink v-else :to="part.path" class="text-copy hover:text-stone-50 underline-offset-4 hover:underline">{{ part.title }}</NuxtLink>
              </li>
            </ol>
          </nav>

          <YouTubeEmbed v-if="note.youtube" :id="note.youtube" :title="note.title" class="mb-10" />

          <ContentRenderer :value="note" class="note-prose" />

          <footer class="mt-14 pt-6 border-t border-line flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[13px]">
            <a v-if="note.linkedin" :href="note.linkedin" target="_blank" rel="noopener" class="flex items-center gap-2 text-copy hover:text-accent-300">
              <UIcon name="i-tabler-brand-linkedin" class="size-4" />Discuss on LinkedIn
            </a>
            <a v-else :href="shareOnLinkedIn" target="_blank" rel="noopener" class="flex items-center gap-2 text-copy hover:text-accent-300">
              <UIcon name="i-tabler-brand-linkedin" class="size-4" />Share on LinkedIn
            </a>
            <a v-if="note.youtube" :href="`https://www.youtube.com/watch?v=${note.youtube}`" target="_blank" rel="noopener" class="flex items-center gap-2 text-copy hover:text-accent-300">
              <UIcon name="i-tabler-brand-youtube" class="size-4" />Watch on YouTube
            </a>
            <a href="/notes/rss.xml" class="flex items-center gap-2 text-copy hover:text-accent-300">
              <UIcon name="i-tabler-rss" class="size-4" />RSS
            </a>
          </footer>
        </article>

        <nav aria-label="More notes" class="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NuxtLink
            v-if="older"
            :to="older.path"
            class="group rounded-xl border border-line p-5 hover:border-accent-500/50 transition-colors"
          >
            <div class="flex items-center gap-1.5 font-mono text-[13px] text-dim"><UIcon name="i-tabler-arrow-left" class="size-3.5" />Older</div>
            <div class="mt-1.5 text-stone-50 group-hover:text-accent-300 transition-colors">{{ older.title }}</div>
          </NuxtLink>
          <span v-else class="hidden sm:block" />
          <NuxtLink
            v-if="newer"
            :to="newer.path"
            class="group rounded-xl border border-line p-5 text-right hover:border-accent-500/50 transition-colors"
          >
            <div class="flex items-center justify-end gap-1.5 font-mono text-[13px] text-dim">Newer<UIcon name="i-tabler-arrow-right" class="size-3.5" /></div>
            <div class="mt-1.5 text-stone-50 group-hover:text-accent-300 transition-colors">{{ newer.title }}</div>
          </NuxtLink>
        </nav>
      </main>

      <aside v-if="toc.length" class="hidden xl:block w-52 shrink-0">
        <nav aria-label="On this page" class="sticky top-24">
          <h2 class="text-xs font-semibold tracking-[0.06em] uppercase text-dim mb-3">On this page</h2>
          <ul class="flex flex-col gap-2 text-sm">
            <li v-for="link in toc" :key="link.id">
              <a :href="`#${link.id}`" class="text-muted hover:text-accent-300 transition-colors">{{ link.text }}</a>
              <ul v-if="link.children?.length" class="mt-2 ml-3 flex flex-col gap-2">
                <li v-for="child in link.children" :key="child.id">
                  <a :href="`#${child.id}`" class="text-dim hover:text-accent-300 transition-colors">{{ child.text }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  </NotesLayout>
</template>
