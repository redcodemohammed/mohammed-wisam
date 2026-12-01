<script setup lang="ts">
import { education } from '~/data/portfolio'
</script>

<template>
  <section id="education" class="py-16">
    <SectionHeader mod="education" title="Education & community" source="EducationSection.vue" />

    <RevealOnScroll>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="rounded-xl border border-line bg-panel p-7 flex flex-col gap-2">
          <div class="font-mono text-[13px] text-muted tabular-nums">{{ education.period }}</div>
          <h3 class="font-display text-2xl font-semibold text-stone-50">{{ education.degree }}</h3>
          <p class="font-serif text-[17px] text-copy">{{ education.school }}</p>
        </div>

        <div class="flex flex-col gap-5">
          <div v-for="item in education.community" :key="item.title" class="rounded-xl border border-line bg-panel p-6">
            <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 class="font-display text-lg font-semibold text-stone-50">{{ item.title }}</h3>
              <span class="font-mono text-[13px] text-muted">{{ item.role }}</span>
            </div>
            <p class="font-serif text-[17px] leading-relaxed text-copy mt-2">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </section>
</template>
