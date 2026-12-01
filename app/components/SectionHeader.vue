<script setup lang="ts">
import { sourceRepo } from '~/data/portfolio'

const props = defineProps<{
  /** module name shown as `pub mod <mod>;` */
  mod: string
  title: string
  subtitle?: string
  /** file for the "source" link: a component name, or a path under app/ (e.g. pages/notes/index.vue) */
  source: string
  /** heading level, so a page title can be an h1 */
  tag?: 'h1' | 'h2'
}>()

const sourceUrl = computed(() => `${sourceRepo}/app/${props.source.includes('/') ? props.source : `components/${props.source}`}`)
</script>

<template>
  <div class="flex flex-col gap-2.5 mb-9">
    <div class="flex items-center gap-3.5 font-mono text-sm">
      <StaggerText
        as="span"
        :text="mod"
        :label="`module ${mod}`"
        prefix="pub mod"
        prefix-class="text-syn-keyword"
        suffix=";"
        :step="40"
        class="text-syn-field"
      />
      <span aria-hidden="true" class="h-px flex-1 bg-gradient-to-r from-accent-700/50 via-white/5 to-transparent" />
      <a
        :href="sourceUrl"
        target="_blank"
        rel="noopener"
        class="text-[13px] text-dim hover:text-accent-300 transition-colors"
        :aria-label="`View the source of the ${title} section on GitHub`"
      >source</a>
    </div>
    <component :is="tag ?? 'h2'" class="font-display font-semibold text-3xl md:text-4xl tracking-[-0.01em] text-stone-50">{{ title }}</component>
    <p v-if="subtitle" class="font-serif text-lg text-muted">{{ subtitle }}</p>
  </div>
</template>
