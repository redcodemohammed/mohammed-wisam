<script setup lang="ts">
import { projects } from '~/data/portfolio'

const derive = (stack: string[]) => {
  const names = stack.slice(0, 5).map(s => s.replace(/[^A-Za-z0-9]/g, ''))
  return names.join(', ') + (stack.length > 5 ? ', …' : '')
}
/** In-progress work ships on nightly; everything else is stable. */
const channel = (period: string) => (/in progress/i.test(period) ? 'nightly' : 'stable')
</script>

<template>
  <section id="projects" class="py-16">
    <SectionHeader mod="projects" title="Projects" source="ProjectsSection.vue" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <RevealOnScroll v-for="project in projects" :key="project.name" class="min-w-0">
        <article class="h-full flex flex-col gap-3 rounded-xl border border-line bg-panel p-6 hover:border-accent-500/40 transition-colors">
          <div class="font-mono text-[13px] text-dim truncate" aria-hidden="true">#[derive({{ derive(project.stack) }})]</div>

          <div class="flex items-start gap-3">
            <h3 class="font-mono text-xl">
              <span class="text-syn-keyword">pub struct</span>{{ ' ' }}
              <span class="font-display font-semibold text-2xl text-stone-50">{{ project.name }}</span><span class="text-syn-punct">;</span>
            </h3>
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener"
              class="ml-auto -mt-1.5 -mr-2 inline-flex items-center justify-center size-11 text-muted hover:text-accent-300 transition-colors"
              :aria-label="`Open ${project.name}`"
            >
              <UIcon name="i-tabler-arrow-up-right" class="text-xl" />
            </a>
          </div>

          <div class="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[13px] text-muted">
            <span
              class="text-xs rounded-full px-2.5 py-0.5 border"
              :class="channel(project.period) === 'nightly'
                ? 'text-accent-300 bg-accent-400/10 border-accent-400/35'
                : 'text-cargo bg-cargo/10 border-cargo/30'"
            >{{ channel(project.period) }}</span>
            <span>{{ project.period }}</span>
            <span class="basis-full">{{ project.context }}</span>
          </div>

          <p class="font-medium text-accent-300">{{ project.status }}</p>
          <p class="flex-1 font-serif text-[17px] leading-relaxed text-copy">{{ project.description }}</p>

          <ul class="flex flex-wrap gap-1.5 mt-1.5" aria-label="Tech stack">
            <li
              v-for="tech in project.stack"
              :key="tech"
              class="font-mono text-xs text-muted border border-line rounded-md px-2 py-0.5"
            >{{ tech }}</li>
          </ul>
        </article>
      </RevealOnScroll>
    </div>
  </section>
</template>
