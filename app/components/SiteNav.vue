<script setup lang="ts">
import { profile } from '~/data/portfolio'

const jumpOpen = useJumpOpen()
const navLinks = [
  ...sections.filter(s => ['about', 'experience', 'projects'].includes(s.id)).map(s => ({ label: s.label, to: `/#${s.id}` })),
  { label: 'Notes', to: '/notes' },
  { label: 'Contact', to: '/#contact' }
]
const route = useRoute()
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
        <span class="flex-1 text-left">Jump to a section or note…</span>
        <kbd class="font-mono text-xs border border-line rounded px-1.5 text-muted">S</kbd>
      </button>

      <nav aria-label="Primary" class="ml-auto flex items-center gap-1 sm:gap-6">
        <a
          v-for="link in navLinks"
          :key="link.to"
          :href="link.to"
          class="hidden md:inline text-[15px] transition-colors"
          :class="link.to === '/notes' && route.path.startsWith('/notes') ? 'text-accent-300' : 'text-muted hover:text-stone-50'"
          :aria-current="link.to === '/notes' && route.path.startsWith('/notes') ? 'page' : undefined"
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
