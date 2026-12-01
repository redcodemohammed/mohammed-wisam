<script setup lang="ts">
import { profile } from '~/data/portfolio'
</script>

<template>
  <footer class="border-t border-line">
    <div class="max-w-7xl mx-auto px-6 lg:px-8 py-7 flex flex-wrap items-center justify-between gap-3 font-mono text-[13px] text-dim">
      <span>© {{ new Date().getFullYear() }} Mohammed Wisam — {{ profile.location }}</span>
      <span class="flex items-center gap-2.5">built with Nuxt and Tailwind <FerrisImg class="w-8" /> rustacean at heart</span>
    </div>
  </footer>
</template>
