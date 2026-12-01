<script setup lang="ts">
/** Shell for the notes pages: chapter sidebar on large screens, a collapsible chapter list on small ones. */
const { data: notes } = await useNotes()
const route = useRoute()
const menuOpen = ref(false)
watch(() => route.path, () => (menuOpen.value = false))
</script>

<template>
  <div class="max-w-7xl mx-auto px-6 lg:px-8 flex gap-12 pt-8 pb-20">
    <aside class="hidden lg:block w-60 shrink-0">
      <div class="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-10 pr-2">
        <NotesSidebar :notes="notes" />
      </div>
    </aside>

    <div class="flex-1 min-w-0">
      <div class="lg:hidden mb-8 rounded-xl border border-line bg-panel">
        <button
          type="button"
          class="w-full flex items-center justify-between gap-3 px-4 py-3 font-mono text-sm text-copy cursor-pointer"
          :aria-expanded="menuOpen"
          aria-controls="notes-mobile-nav"
          @click="menuOpen = !menuOpen"
        >
          <span><span class="text-syn-keyword">use</span> notes::<span class="text-syn-type">chapters</span>;</span>
          <UIcon name="i-tabler-chevron-down" class="size-4 transition-transform" :class="menuOpen && 'rotate-180'" />
        </button>
        <div v-show="menuOpen" id="notes-mobile-nav" class="border-t border-line px-4 py-5">
          <NotesSidebar :notes="notes" />
        </div>
      </div>
      <slot />
    </div>
  </div>
</template>
