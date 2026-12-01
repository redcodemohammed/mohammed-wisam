<script setup lang="ts">
import { profile, socials } from '~/data/portfolio'

const linkedin = socials.find(s => s.label === 'LinkedIn')!
const { copied, copy } = useCopyEmail()
</script>

<template>
  <section id="contact" class="pt-16 pb-20">
    <SectionHeader mod="contact" title="Contact" source="ContactSection.vue" />

    <RevealOnScroll>
      <div class="max-w-3xl rounded-xl border border-line bg-ink-deep px-6 py-5 font-mono text-sm leading-7 text-syn-field overflow-x-auto" aria-hidden="true">
        <div><span class="text-accent-400">$</span> cargo run --release --bin contact</div>
        <div class="whitespace-pre"><span class="text-cargo font-bold">   Compiling</span> collaboration v0.1.0 (you + me)</div>
        <div class="whitespace-pre"><span class="text-cargo font-bold">    Finished</span> `release` profile [optimized] target(s)</div>
        <div class="whitespace-pre"><span class="text-cargo font-bold">     Running</span> `target/release/contact`</div>
      </div>

      <StaggerText
        as="p"
        text="Let's build something real."
        :step="30"
        class="font-display font-bold text-4xl md:text-6xl leading-[1.04] tracking-[-0.02em] text-stone-50 mt-10"
      />

      <div class="flex flex-wrap items-center gap-3 mt-8">
        <UButton size="lg" icon="i-tabler-mail" :to="`mailto:${profile.email}`">{{ profile.email }}</UButton>
        <UTooltip :text="copied ? 'Copied' : 'Copy email address'">
          <UButton
            size="lg"
            color="neutral"
            variant="outline"
            :icon="copied ? 'i-tabler-check' : 'i-tabler-copy'"
            aria-label="Copy email address"
            @click="copy(profile.email)"
          />
        </UTooltip>
        <UButton size="lg" color="neutral" variant="outline" :icon="linkedin.icon" :to="linkedin.url" target="_blank">
          LinkedIn
        </UButton>
      </div>

      <div class="h-12 mt-4" aria-live="polite">
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-1"
          leave-active-class="transition duration-200"
          leave-to-class="opacity-0"
        >
          <div
            v-if="copied"
            class="inline-flex items-center gap-2.5 rounded-lg border border-line bg-panel px-3.5 py-2.5 font-mono text-[13px] text-syn-field"
          >
            <span class="text-cargo font-bold">Finished</span> copied `{{ profile.email }}` to clipboard
          </div>
        </Transition>
      </div>
    </RevealOnScroll>
  </section>
</template>
