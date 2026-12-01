<script setup lang="ts">
const { data: notes } = await useNotes()
const latest = computed(() => notes.value.slice(0, 3))
</script>

<template>
  <section id="notes" class="py-16">
    <SectionHeader
      mod="notes"
      title="Latest notes"
      subtitle="Write-ups on Rust, backends and the problems I ran into along the way."
      source="NotesSection.vue"
    />

    <RevealOnScroll>
      <div v-if="latest.length" class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <NoteCard v-for="note in latest" :key="note.path" :note="note" />
      </div>
      <p v-else class="font-mono text-[15px] text-dim">// the first notes are being written</p>
      <NuxtLink
        to="/notes"
        class="mt-7 inline-flex items-center gap-2 font-mono text-sm text-accent-300 hover:text-accent-400"
      >All notes<UIcon name="i-tabler-arrow-right" class="size-4" /></NuxtLink>
    </RevealOnScroll>
  </section>
</template>
