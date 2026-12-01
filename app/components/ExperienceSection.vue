<script setup lang="ts">
import { experience } from '~/data/portfolio'

/** "Front-end Web Developer" -> "FrontendWebDeveloper", "Al Qaseh" -> "AlQaseh" */
const ident = (s: string) => s.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(' ')
  .map(w => w[0]!.toUpperCase() + w.slice(1)).join('')

// Open the two most recent roles by default, like rustdoc's expanded impls.
const open = ref(experience.map((_, i) => i < 2))
</script>

<template>
  <section id="experience" class="py-16">
    <SectionHeader
      mod="experience"
      title="Experience"
      subtitle="Every role, as an implementation. Expand one to read the details."
      source="ExperienceSection.vue"
    />

    <div class="flex flex-col gap-3.5">
      <RevealOnScroll v-for="(job, i) in experience" :key="job.company" class="min-w-0">
        <details
          class="group rounded-xl border border-line bg-panel overflow-hidden"
          :open="open[i]"
          @toggle="open[i] = ($event.target as HTMLDetailsElement).open"
        >
          <summary class="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-panel-2 transition-colors">
            <span class="font-mono text-sm text-dim w-6" aria-hidden="true">{{ open[i] ? '[−]' : '[+]' }}</span>
            <span class="font-mono text-[15px] min-w-0">
              <span class="text-syn-keyword">impl</span>{{ ' ' }}<span class="text-syn-type">{{ ident(job.role) }}</span>{{ ' ' }}<span class="text-syn-keyword">for</span>{{ ' ' }}<span class="text-syn-type">{{ ident(job.company) }}</span>
            </span>
            <span class="ml-auto font-mono text-[13px] text-muted tabular-nums">{{ job.period }}</span>
          </summary>

          <div class="border-t border-line px-5 pb-6 pt-5 md:pl-14">
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 class="font-display text-[22px] font-semibold text-stone-50">{{ job.role }}</h3>
              <span class="text-[17px] text-accent-300">@ {{ job.company }}</span>
              <span class="font-mono text-[13px] text-dim">{{ [job.type, job.location].filter(Boolean).join(' · ') }}</span>
            </div>
            <ul class="mt-3.5 flex flex-col gap-2">
              <li v-for="point in job.points" :key="point" class="flex gap-3 font-serif text-[17px] leading-relaxed text-copy">
                <span class="font-mono text-sm text-dim shrink-0 pt-0.5 select-none" aria-hidden="true">///</span>
                <span>{{ point }}</span>
              </li>
            </ul>
          </div>
        </details>
      </RevealOnScroll>
    </div>
  </section>
</template>
