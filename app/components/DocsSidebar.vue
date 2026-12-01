<script setup lang="ts">
import { profile, socials } from '~/data/portfolio'

const active = ref<string>('about')

onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id
      }
    },
    { rootMargin: '-30% 0px -60% 0px' }
  )
  for (const s of sections) {
    const el = document.getElementById(s.id)
    if (el) observer.observe(el)
  }
  const onScroll = () => {
    const first = document.getElementById(sections[0].id)
    if (first && window.scrollY + window.innerHeight * 0.3 < first.offsetTop) active.value = sections[0].id
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active.value = 'contact'
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onUnmounted(() => {
    observer.disconnect()
    window.removeEventListener('scroll', onScroll)
  })
})

const links = [
  { label: 'resume.pdf', icon: 'i-tabler-file-text', url: profile.resumeUrl },
  ...socials.filter(s => s.label !== 'Email')
]
</script>

<template>
  <aside class="hidden lg:block w-56 shrink-0">
    <div class="sticky top-24 flex flex-col gap-8 pb-10">
      <div class="flex flex-col gap-1">
        <span class="font-mono text-[13px] text-dim">Crate</span>
        <span class="font-mono font-bold text-stone-50">mohammed_wisam</span>
        <span class="font-mono text-[13px] text-dim">karbala, iq · {{ profile.yearsOfExperience }} yrs</span>
      </div>

      <nav aria-label="Sections">
        <h2 class="text-xs font-semibold tracking-[0.06em] uppercase text-dim mb-2">Modules</h2>
        <a
          v-for="s in sections"
          :key="s.id"
          :href="`#${s.id}`"
          class="block px-3 py-1.5 font-mono text-sm border-l-2 transition-colors"
          :class="active === s.id
            ? 'border-accent-400 bg-accent-400/10 text-accent-300'
            : 'border-line text-copy hover:text-stone-50 hover:border-stone-500'"
          :aria-current="active === s.id ? 'location' : undefined"
        >{{ s.id }}</a>
      </nav>

      <nav aria-label="Links">
        <h2 class="text-xs font-semibold tracking-[0.06em] uppercase text-dim mb-2">Links</h2>
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.url"
          target="_blank"
          rel="noopener"
          class="flex items-center gap-2.5 py-1.5 text-[15px] text-copy hover:text-accent-300 transition-colors"
        >
          <UIcon :name="link.icon" class="size-4 text-dim" />{{ link.label }}
        </a>
      </nav>
    </div>
  </aside>
</template>
