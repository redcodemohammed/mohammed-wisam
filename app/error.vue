<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const route = useRoute()

const notFound = computed(() => props.error.statusCode === 404)
const path = computed(() => route.fullPath || '/')
const code = computed(() => (notFound.value ? 'E0404' : `E0${props.error.statusCode ?? 500}`))
const carets = computed(() => '^'.repeat(Math.max(1, Math.min(path.value.length, 48))))

useSeoMeta({ title: notFound.value ? 'Page not found — Mohammed Wisam' : 'Something broke — Mohammed Wisam', robots: 'noindex' })

const home = (hash = '') => clearError({ redirect: `/${hash}` })
const suggestions = ['projects', 'experience', 'contact']
</script>

<template>
  <UApp>
    <SiteNav />
    <main class="max-w-5xl mx-auto px-6 lg:px-8 py-16 md:py-24 flex flex-col lg:flex-row lg:items-center gap-12">
      <div class="flex-1 min-w-0">
        <h1 class="sr-only">{{ notFound ? 'Page not found' : 'Something went wrong' }}</h1>
        <div class="rounded-xl border border-line bg-ink-deep p-6 font-mono text-[15px] leading-7 text-syn-field overflow-x-auto">
          <div>
            <span class="text-rustc-error font-bold">error[{{ code }}]</span><span class="font-bold text-stone-50">: {{ notFound ? 'page not found' : (error.statusMessage || 'something went wrong').toLowerCase() }}</span>
          </div>
          <div class="whitespace-pre"><span class="text-rustc-gutter font-bold">{{ ' --> ' }}</span>mohammedwisam.is-a.dev{{ path }}</div>
          <div class="whitespace-pre text-rustc-gutter font-bold">  |</div>
          <div class="whitespace-pre"><span class="text-rustc-gutter font-bold">1 |</span>{{ ` GET ${path}` }}</div>
          <div class="whitespace-pre"><span class="text-rustc-gutter font-bold">  |</span>{{ '     ' }}<span class="text-rustc-error font-bold">{{ carets }} {{ notFound ? 'no route by this name in this crate' : 'the request panicked here' }}</span></div>
          <div class="whitespace-pre text-rustc-gutter font-bold">  |</div>
          <div class="whitespace-pre"><span class="text-rustc-help font-bold">help</span><span class="text-stone-50">: try one of these modules</span></div>
          <div class="flex flex-wrap gap-x-5">
            <span class="text-rustc-gutter font-bold whitespace-pre">  |</span>
            <button
              v-for="s in suggestions"
              :key="s"
              type="button"
              class="text-accent-300 hover:text-accent-400 underline underline-offset-4 cursor-pointer"
              @click="home(`#${s}`)"
            >/#{{ s }}</button>
          </div>
        </div>
        <div class="mt-7">
          <UButton size="lg" icon="i-tabler-arrow-left" @click="home()">Back to home</UButton>
        </div>
      </div>
      <FerrisImg variant="panics" alt="Ferris the crab, panicking" class="w-64 md:w-72 shrink-0 self-center" />
    </main>
    <JumpPalette />
  </UApp>
</template>
