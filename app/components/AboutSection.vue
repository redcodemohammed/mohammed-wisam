<script setup lang="ts">
import { about, profile } from '~/data/portfolio'

const facts = [
  { key: 'currently', value: profile.currently },
  { key: 'based_in', value: profile.location },
  { key: 'building', value: profile.building }
]
</script>

<template>
  <section id="about" class="py-16">
    <SectionHeader mod="about" title="About" source="AboutSection.vue" />

    <RevealOnScroll>
      <div class="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-10 items-start">
        <p class="font-serif text-xl md:text-2xl leading-relaxed text-copy">
          <template v-for="(part, i) in about" :key="i">
            <span v-if="part.highlight" class="text-accent-300">{{ part.text }}</span>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>

        <div class="rounded-xl border border-line bg-panel p-7">
          <div class="flex items-baseline gap-3">
            <span class="font-display font-bold text-6xl leading-none text-accent-400 tabular-nums">{{ profile.yearsOfExperience }}</span>
            <span class="text-[15px] text-muted">years of hands-on experience</span>
          </div>
          <div class="h-px bg-line my-6" />
          <div class="font-mono text-sm leading-7 text-syn-field" role="group" aria-label="Quick facts">
            <div class="whitespace-pre"><span class="text-syn-keyword">let</span>{{ ' me ' }}<span class="text-syn-punct">=</span>{{ ' ' }}<span class="text-syn-type">Engineer</span>{{ ' ' }}<span class="text-syn-punct">{</span></div>
            <div v-for="fact in facts" :key="fact.key" class="pl-8 -indent-4">
              {{ fact.key }}<span class="text-syn-punct">:</span>{{ ' ' }}<span class="text-syn-string">"{{ fact.value }}"</span><span class="text-syn-punct">,</span>
            </div>
            <div class="text-syn-punct">};</div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </section>
</template>
