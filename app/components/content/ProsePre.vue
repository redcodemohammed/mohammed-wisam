<script setup lang="ts">
/**
 * Code blocks in notes. Fence options:
 *   ```rust [src/main.rs]           filename tab
 *   ```rust [src/main.rs] {2,4-5}   highlighted lines
 *   ```rust playground              adds an "Open in Rust Playground" link
 */
const props = withDefaults(defineProps<{
  code?: string
  language?: string | null
  filename?: string | null
  highlights?: number[]
  meta?: string | null
  class?: string | null
}>(), { code: '', language: null, filename: null, highlights: () => [], meta: null, class: null })

const copied = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
const copy = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    return
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}

const label = computed(() => props.filename ?? props.language ?? 'text')
const playground = computed(() =>
  props.language === 'rust' && /\bplayground\b/.test(props.meta ?? '')
    ? `https://play.rust-lang.org/?version=stable&mode=debug&edition=2024&code=${encodeURIComponent(props.code)}`
    : null
)
</script>

<template>
  <div class="note-code my-7 rounded-xl border border-line bg-ink-deep overflow-hidden">
    <div class="flex items-center gap-3 px-4 h-10 border-b border-line bg-panel font-mono text-[13px]">
      <span class="truncate" :class="filename ? 'text-syn-field' : 'text-dim'">{{ label }}</span>
      <span class="ml-auto flex items-center gap-4 shrink-0">
        <a
          v-if="playground"
          :href="playground"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-1.5 text-dim hover:text-accent-300 transition-colors"
        ><UIcon name="i-tabler-player-play" class="size-3.5" />Playground</a>
        <button
          type="button"
          class="flex items-center gap-1.5 cursor-pointer transition-colors"
          :class="copied ? 'text-cargo' : 'text-dim hover:text-accent-300'"
          :aria-label="copied ? 'Copied' : 'Copy code'"
          @click="copy"
        >
          <UIcon :name="copied ? 'i-tabler-check' : 'i-tabler-copy'" class="size-3.5" />{{ copied ? 'Copied' : 'Copy' }}
        </button>
      </span>
    </div>
    <pre :class="props.class" class="overflow-x-auto py-4 text-[14.5px] leading-[1.7]"><slot /></pre>
  </div>
</template>

<style>
.note-code pre code .line {
  display: block;
  min-height: 1lh;
  padding: 0 1.25rem;
}
.note-code pre code .line.highlight {
  background: rgb(251 122 60 / 0.09);
  box-shadow: inset 2px 0 0 var(--color-accent-500);
}
</style>
