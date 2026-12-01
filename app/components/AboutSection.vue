<script setup lang="ts">
import { about, profile } from '~/data/portfolio'
</script>

<template>
  <section id="about" class="py-24">
    <div class="max-w-6xl mx-auto px-6">
      <SectionHeader title="about" />

      <RevealOnScroll>
        <div class="grid lg:grid-cols-[1.5fr_1fr] gap-12 items-start">
          <p class="text-xl md:text-2xl leading-relaxed text-neutral-300">
            <template v-for="(part, i) in about" :key="i">
              <span v-if="part.highlight" class="text-neutral-50">{{ part.text }}</span>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>

          <div class="border border-white/10 rounded-xl p-8 bg-white/[0.02]">
            <div class="font-display font-medium text-6xl text-neutral-50 tabular-nums">{{ profile.yearsOfExperience }}</div>
            <div class="text-sm text-neutral-500 mt-2">years of hands-on experience</div>
            <div class="h-px bg-white/10 my-6" />
            <dl class="font-mono text-sm space-y-2">
              <div class="flex gap-4">
                <dt class="text-neutral-600 w-20 shrink-0">currently</dt>
                <dd class="text-neutral-300">{{ profile.currently }}</dd>
              </div>
              <div class="flex gap-4">
                <dt class="text-neutral-600 w-20 shrink-0">based in</dt>
                <dd class="text-neutral-300">{{ profile.location }}</dd>
              </div>
              <div class="flex gap-4">
                <dt class="text-neutral-600 w-20 shrink-0">building</dt>
                <dd class="text-neutral-300">{{ profile.building }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </RevealOnScroll>
    </div>
  </section>
</template>
