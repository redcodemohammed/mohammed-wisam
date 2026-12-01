<script setup lang="ts">
import { profile, socials } from '~/data/portfolio'

const status = `"${profile.availability}"`
</script>

<template>
  <section id="top" class="flex flex-col xl:flex-row xl:items-center gap-12 pt-10 pb-20 md:pt-16">
    <div class="flex-1 min-w-0 @container">
      <StaggerText
        as="p"
        :text="status"
        :label="profile.availability"
        prefix="#[status ="
        prefix-class="text-syn-punct"
        suffix="]"
        :step="20"
        class="font-mono text-sm text-syn-string mb-6"
      />

      <h1 class="font-display font-bold leading-[0.98] tracking-[-0.025em] text-stone-50 text-[min(3.75rem,19cqi)] md:text-[min(4.5rem,19cqi)] xl:text-[min(6rem,19cqi)]">
        <StaggerText as="span" text="Mohammed" :step="50" class="block" />
        <span class="block"><StaggerText as="span" text="Wisam" :step="50" /><span class="text-accent-400">.</span></span>
      </h1>

      <StaggerText as="p" :text="profile.role" :step="14" class="text-xl md:text-2xl text-accent-300 mt-6" />

      <RevealOnScroll :delay="700">
        <p class="font-serif text-lg md:text-[19px] leading-relaxed text-copy mt-4 max-w-xl">
          <span class="font-mono text-[15px] text-dim select-none" aria-hidden="true">//! </span>{{ profile.tagline }}
        </p>
      </RevealOnScroll>

      <RevealOnScroll :delay="850">
        <div class="flex flex-wrap items-center gap-3 mt-8">
          <UButton size="lg" icon="i-tabler-file-text" :to="profile.resumeUrl" target="_blank">View Resume</UButton>
          <UButton size="lg" color="neutral" variant="outline" icon="i-tabler-brand-github" :to="profile.githubUrl" target="_blank">
            GitHub
          </UButton>
          <div class="flex items-center ml-1">
            <UTooltip v-for="social in socials.filter(s => s.label !== 'GitHub')" :key="social.label" :text="social.label">
              <a
                :href="social.url"
                :target="social.url.startsWith('http') ? '_blank' : undefined"
                rel="noopener"
                class="inline-flex items-center justify-center size-11 text-muted hover:text-accent-300 transition-colors"
                :aria-label="social.label"
              >
                <UIcon :name="social.icon" class="text-xl" />
              </a>
            </UTooltip>
          </div>
        </div>
      </RevealOnScroll>
    </div>

    <RevealOnScroll :delay="400" class="xl:w-[520px] shrink-0">
      <CodePanel />
    </RevealOnScroll>
  </section>
</template>
