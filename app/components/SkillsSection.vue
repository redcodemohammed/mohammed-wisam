<script setup lang="ts">
import { familiar, skillGroups } from '~/data/portfolio'

/** "Languages & Runtime" -> "languages-runtime" */
const tableKey = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
</script>

<template>
  <section id="skills" class="py-16">
    <SectionHeader
      mod="skills"
      title="Skills"
      subtitle="Declared like dependencies, because that is what they are."
      source="SkillsSection.vue"
    />

    <RevealOnScroll>
      <div class="rounded-xl border border-line bg-panel overflow-hidden">
        <div class="flex border-b border-line bg-panel-2 font-mono text-[13px]">
          <span class="px-4 py-2.5 border-b-2 border-accent-400 text-stone-50">Cargo.toml</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-9 gap-y-7 p-6 pb-2">
          <div v-for="group in skillGroups" :key="group.title" class="flex flex-col gap-2.5">
            <h3 class="font-mono text-sm">
              <span class="text-syn-punct">[</span><span class="text-syn-type">dependencies.{{ tableKey(group.title) }}</span><span class="text-syn-punct">]</span>
              <span class="text-dim">{{ ' # ' + group.title }}</span>
            </h3>
            <ul class="flex flex-wrap gap-2">
              <li
                v-for="skill in group.skills"
                :key="skill"
                class="font-mono text-[13px] text-syn-field bg-panel-2 border border-line rounded-md px-2.5 py-1 hover:border-accent-500/50 hover:text-accent-200 transition-colors"
              >{{ skill }}</li>
            </ul>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2 mt-4 px-6 pt-5 pb-6 border-t border-dashed border-line">
          <h3 class="font-mono text-sm mr-1.5">
            <span class="text-syn-punct">[</span><span class="text-syn-type">dev-dependencies</span><span class="text-syn-punct">]</span>
            <span class="text-dim">{{ ' # also familiar with' }}</span>
          </h3>
          <span
            v-for="skill in familiar"
            :key="skill"
            class="font-mono text-xs text-muted border border-dashed border-line rounded-md px-2.5 py-0.5"
          >{{ skill }}</span>
        </div>
      </div>
    </RevealOnScroll>
  </section>
</template>
