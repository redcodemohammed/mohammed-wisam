<script setup lang="ts">
import type { NoteSummary } from '~/composables/notes'

defineProps<{ note: NoteSummary }>()
</script>

<template>
  <NuxtLink
    :to="note.path"
    class="group block rounded-xl border border-line bg-panel p-6 hover:border-accent-500/50 transition-colors"
  >
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-muted">
      <time :datetime="note.date" class="tabular-nums">{{ formatNoteDate(note.date, 'short') }}</time>
      <span aria-hidden="true" class="text-line">/</span>
      <span>{{ note.chapter }}</span>
      <span v-if="note.series" class="rounded border border-line px-1.5 text-dim">
        {{ note.series }}<template v-if="note.part">, part {{ note.part }}</template>
      </span>
    </div>
    <h3 class="mt-2.5 font-display text-xl font-semibold text-stone-50 group-hover:text-accent-300 transition-colors">{{ note.title }}</h3>
    <p class="mt-2 font-serif text-[17px] leading-relaxed text-copy">{{ note.description }}</p>
  </NuxtLink>
</template>
