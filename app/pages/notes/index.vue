<script setup lang="ts">
import { profile } from '~/data/portfolio'

const { data: notes } = await useNotes()

const title = `Notes · ${profile.name}`
const description = 'Notes on Rust, backend systems and shipping software: what I tried, what broke, and what I would do again.'
const url = new URL('/notes', profile.website).href
const ogImage = new URL('/og-image.png', profile.website).href

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: url,
  ogSiteName: profile.name,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage
})
useHead({
  link: [
    { rel: 'canonical', href: url },
    { rel: 'alternate', type: 'application/rss+xml', title: 'Notes RSS feed', href: '/notes/rss.xml' }
  ]
})
</script>

<template>
  <NotesLayout>
    <main>
      <SectionHeader
        mod="notes"
        tag="h1"
        title="Notes"
        :subtitle="description"
        source="pages/notes/index.vue"
      />

      <div v-if="notes.length" class="flex flex-col gap-5 max-w-3xl">
        <NoteCard v-for="note in notes" :key="note.path" :note="note" />
      </div>
      <div v-else class="max-w-3xl rounded-xl border border-line bg-ink-deep p-6 font-mono text-[15px] leading-7">
        <div class="whitespace-pre"><span class="text-cargo font-bold">{{ '   Compiling' }}</span> notes v0.1.0</div>
        <div class="text-dim">// the first notes are being written</div>
      </div>

      <p class="mt-10 font-mono text-[13px] text-dim">
        Follow along with the <a href="/notes/rss.xml" class="text-accent-300 hover:text-accent-400 underline underline-offset-4">RSS feed</a>.
      </p>
    </main>
  </NotesLayout>
</template>
