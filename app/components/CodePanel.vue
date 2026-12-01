<script setup lang="ts">
import { profile } from '~/data/portfolio'

type Tab = 'main.rs' | 'Cargo.toml'
const tab = ref<Tab>('main.rs')

/** Each line is a list of [token class, text] pairs. */
type Line = [string, string][]
const K = 'text-syn-keyword', T = 'text-syn-type', S = 'text-syn-string', F = 'text-syn-field', P = 'text-syn-punct', C = 'text-dim'

const files: Record<Tab, Line[]> = {
  'main.rs': [
    [[K, 'use'], ['', ' '], [F, 'mohammed_wisam::prelude::*'], [P, ';']],
    [],
    [[K, 'fn'], ['', ' '], [T, 'main'], [P, '() -> '], [T, 'Result'], [P, '<(), '], [T, 'Error'], [P, '> {']],
    [['', '    '], [K, 'let'], ['', ' me '], [P, '= '], [T, 'Engineer'], [P, '::'], [F, 'new'], [P, '('], [S, '"Mohammed Wisam"'], [P, ')']],
    [['', '        '], [P, '.'], [F, 'stack'], [P, '(['], [S, '"Rust"'], [P, ', '], [S, '"TypeScript"'], [P, ', '], [S, '"Nuxt"'], [P, '])']],
    [['', '        '], [P, '.'], [F, 'based_in'], [P, '('], [S, '"Karbala, Iraq"'], [P, ')']],
    [['', '        '], [P, '.'], [F, 'status'], [P, '('], [T, 'Status'], [P, '::'], [T, 'OpenToOpportunities'], [P, ');']],
    [],
    [['', '    me'], [P, '.'], [F, 'ship'], [P, '()?;'], ['', '  '], [C, '// APIs, real-time systems, CI/CD']],
    [['', '    '], [T, 'Ok'], [P, '(())']],
    [[P, '}']]
  ],
  'Cargo.toml': [
    [[P, '['], [T, 'package'], [P, ']']],
    [[F, 'name'], [P, ' = '], [S, '"mohammed_wisam"']],
    [[F, 'version'], [P, ' = '], [S, '"4.0.0"'], ['', '  '], [C, '# 4+ years in production']],
    [[F, 'edition'], [P, ' = '], [S, '"2024"']],
    [],
    [[P, '['], [T, 'dependencies'], [P, ']']],
    [[F, 'rust'], [P, ' = '], [S, '"daily"']],
    [[F, 'typescript'], [P, ' = '], [S, '"daily"']],
    [[F, 'nuxt'], [P, ' = { '], [F, 'version'], [P, ' = '], [S, '"4"'], [P, ', '], [F, 'features'], [P, ' = ['], [S, '"ssr"'], [P, '] }']],
    [[F, 'postgres'], [P, ' = '], [S, '"*"']]
  ]
}

// --- "Run": stream a cargo-style build log, then the program's output ---
const output = ref<{ kind: 'cargo' | 'stdout', verb?: string, text: string }[]>([])
const running = ref(false)
const steps = [
  { kind: 'cargo', verb: 'Compiling', text: 'mohammed_wisam v4.0.0' },
  { kind: 'cargo', verb: 'Finished', text: '`dev` profile [unoptimized + debuginfo] in 0.42s' },
  { kind: 'cargo', verb: 'Running', text: '`target/debug/mohammed_wisam`' },
  { kind: 'stdout', text: profile.runOutput }
] as const

let timers: ReturnType<typeof setTimeout>[] = []
const run = () => {
  timers.forEach(clearTimeout)
  timers = []
  output.value = []
  running.value = true
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  steps.forEach((step, i) => {
    timers.push(setTimeout(() => {
      output.value.push({ ...step })
      if (i === steps.length - 1) running.value = false
    }, reduced ? 0 : 220 + i * 380))
  })
}
onUnmounted(() => timers.forEach(clearTimeout))
</script>

<template>
  <div class="relative pt-12 min-w-0">
    <FerrisImg class="absolute -top-1 right-28 w-28 z-10 pointer-events-none" />
    <div class="relative rounded-xl border border-line bg-panel overflow-hidden">
      <div class="flex items-center border-b border-line bg-panel-2 font-mono text-[13px]" role="tablist" aria-label="Files">
        <button
          v-for="name in (Object.keys(files) as Tab[])"
          :key="name"
          type="button"
          role="tab"
          :aria-selected="tab === name"
          class="px-4 py-2.5 border-b-2 transition-colors cursor-pointer"
          :class="tab === name ? 'border-accent-400 text-stone-50' : 'border-transparent text-dim hover:text-copy'"
          @click="tab = name"
        >{{ name }}</button>
        <button
          type="button"
          class="ml-auto mr-2 inline-flex items-center gap-1.5 h-8 px-3 rounded-md bg-accent-400 text-ink font-bold hover:bg-accent-300 transition-colors cursor-pointer disabled:opacity-70"
          :disabled="running"
          @click="run"
        >
          <UIcon name="i-tabler-player-play-filled" class="size-3.5" />Run
        </button>
      </div>

      <pre
        class="py-4 pr-4 font-mono text-[13px] sm:text-sm leading-7 text-syn-field overflow-x-auto"
        role="tabpanel"
        :aria-label="tab"
      ><code><span v-for="(line, i) in files[tab]" :key="`${tab}-${i}`" class="flex"><span class="w-10 shrink-0 pr-4 text-right text-stone-600 select-none" aria-hidden="true">{{ i + 1 }}</span><span><span v-for="(tok, j) in line" :key="j" :class="tok[0]">{{ tok[1] }}</span>{{ line.length ? '' : ' ' }}</span></span></code></pre>

      <div
        v-if="output.length"
        class="border-t border-line bg-ink-deep px-4 py-3.5 font-mono text-[13px] leading-6 text-syn-field"
        aria-live="polite"
      >
        <div class="text-xs text-dim mb-1.5">Output</div>
        <div v-for="(o, i) in output" :key="i" class="whitespace-pre-wrap">
          <template v-if="o.kind === 'cargo'"><span class="text-cargo font-bold inline-block w-[11ch] text-right">{{ o.verb }}</span> {{ o.text }}</template>
          <span v-else class="block mt-1.5 text-stone-50">{{ o.text }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
