<script setup lang="ts">
import { profile } from '~/data/portfolio'

const jumpOpen = useJumpOpen()
const navLinks = sections.filter(s => ['about', 'experience', 'projects', 'contact'].includes(s.id))
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-sm">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center gap-4 lg:gap-8">
      <NuxtLink to="/" class="flex items-center gap-2.5 font-mono font-bold text-lg text-stone-50 shrink-0" aria-label="Mohammed Wisam, home">
        <FerrisImg class="w-10" />
        <span>mw<span class="text-accent-400">.rs</span></span>
      </NuxtLink>

      <button
        type="button"
        class="hidden sm:flex flex-1 max-w-md items-center gap-2.5 h-10 px-3 rounded-lg border border-line bg-panel text-dim text-sm hover:border-accent-500/50 transition-colors cursor-pointer"
        aria-keyshortcuts="S Control+K Meta+K"
        @click="jumpOpen = true"
      >
        <UIcon name="i-tabler-search" class="size-4" />
        <span class="flex-1 text-left">Jump to a section…</span>
        <kbd class="font-mono text-xs border border-line rounded px-1.5 text-muted">S</kbd>
      </button>

      <nav aria-label="Primary" class="ml-auto flex items-center gap-1 sm:gap-6">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`/#${link.id}`"
          class="hidden md:inline text-[15px] text-muted hover:text-stone-50 transition-colors"
        >{{ link.label }}</a>
        <UButton
          class="sm:hidden"
          color="neutral"
          variant="ghost"
          icon="i-tabler-search"
          aria-label="Jump to a section"
          @click="jumpOpen = true"
        />
        <UButton icon="i-tabler-file-text" :to="profile.resumeUrl" target="_blank">Resume</UButton>
      </nav>
    </div>
  </header>
</template>
