<!-- Ferris the crab, the unofficial Rust mascot (public domain artwork from rustacean.net). -->
<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'happy' | 'panics', alt?: string }>(), { variant: 'happy', alt: '' })
</script>

<template>
  <img
    :src="variant === 'panics' ? '/ferris/ferris-panics.svg' : '/ferris/ferris.svg'"
    :alt="alt"
    :aria-hidden="alt ? undefined : 'true'"
    :width="variant === 'panics' ? 1435 : 1200"
    :height="variant === 'panics' ? 947 : 800"
    decoding="async"
    class="h-auto select-none"
    draggable="false"
  >
</template>
