<script setup lang="ts">
/** Link preview card for a note: 1200x630, flat ink background, copper accents, Ferris. */
const {
  title = 'A note about Rust',
  chapter = 'Rust in production',
  date = '1 December 2026'
} = defineProps<{ title?: string, chapter?: string, date?: string }>()
</script>

<template>
  <div class="w-full h-full flex flex-col justify-between p-[72px]" style="background-color: #110d0b; color: #f5f5f4;">
    <div class="flex items-center justify-between w-full">
      <div class="flex items-center text-[30px]" style="color: #c9bfb6;">
        <span style="color: #fb7a3c;">pub mod</span>
        <span class="ml-[14px]">notes::{{ chapter.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') }};</span>
      </div>
      <img src="/ferris/ferris.svg" width="150" height="100" alt="">
    </div>

    <div class="flex flex-col">
      <div class="text-[68px] font-bold leading-[1.1]" style="color: #f5f5f4; letter-spacing: -0.01em;">{{ title }}</div>
    </div>

    <div class="flex items-center justify-between w-full text-[28px] pt-[28px]" style="border-top: 2px solid #30261f; color: #a89d93;">
      <span>mohammedwisam.is-a.dev/notes</span>
      <span style="color: #fb7a3c;">{{ date }}</span>
    </div>
  </div>
</template>
