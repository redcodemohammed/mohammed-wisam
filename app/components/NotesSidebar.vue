<script setup lang="ts">
import type { NoteSummary } from '~/composables/notes'

const props = defineProps<{ notes: NoteSummary[] }>()
const route = useRoute()
const chapters = computed(() => groupByChapter(props.notes))
</script>

<template>
  <nav aria-label="Notes" class="flex flex-col gap-7">
    <NuxtLink
      to="/notes"
      class="flex flex-col gap-1 group"
      :aria-current="route.path === '/notes' ? 'page' : undefined"
    >
      <span class="font-mono text-[13px] text-dim">Book</span>
      <span class="font-mono font-bold text-stone-50 group-hover:text-accent-300 transition-colors">notes</span>
      <span class="font-mono text-[13px] text-dim">{{ notes.length }} {{ notes.length === 1 ? 'note' : 'notes' }}</span>
    </NuxtLink>

    <div v-for="(chapter, i) in chapters" :key="chapter.title">
      <h2 class="text-xs font-semibold tracking-[0.06em] uppercase text-dim mb-2">
        <span class="font-mono text-accent-500/80 mr-1">{{ i + 1 }}.</span>{{ chapter.title }}
      </h2>
      <NuxtLink
        v-for="note in chapter.notes"
        :key="note.path"
        :to="note.path"
        class="block px-3 py-1.5 text-[15px] leading-snug border-l-2 transition-colors"
        :class="route.path === note.path
          ? 'border-accent-400 bg-accent-400/10 text-accent-300'
          : 'border-line text-copy hover:text-stone-50 hover:border-stone-500'"
        :aria-current="route.path === note.path ? 'page' : undefined"
      >{{ note.title }}</NuxtLink>
    </div>

    <a href="/notes/rss.xml" class="flex items-center gap-2.5 text-[15px] text-copy hover:text-accent-300 transition-colors">
      <UIcon name="i-tabler-rss" class="size-4 text-dim" />RSS feed
    </a>
  </nav>
</template>
