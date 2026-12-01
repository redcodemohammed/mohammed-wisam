<script setup lang="ts">
import { profile, projects, socials } from '~/data/portfolio'

const open = useJumpOpen()
const { copy } = useCopyEmail()
const route = useRoute()

defineShortcuts({
  s: () => (open.value = true),
  meta_k: { usingInput: true, handler: () => (open.value = !open.value) }
})

const go = async (id: string) => {
  open.value = false
  if (route.path !== '/') return navigateTo({ path: '/', hash: `#${id}` })
  await nextTick()
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}
const openUrl = (url: string) => {
  open.value = false
  window.open(url, url.startsWith('http') || url.endsWith('.pdf') ? '_blank' : '_self', 'noopener')
}

// Note titles and headings come from a small prerendered JSON file, fetched the first time the palette opens.
type NotesIndex = { notes: { path: string, title: string, chapter: string }[], headings: { path: string, title: string, note: string }[] }
const notesIndex = ref<NotesIndex>({ notes: [], headings: [] })
let notesLoaded = false
watch(open, async (isOpen) => {
  if (!isOpen || notesLoaded) return
  notesLoaded = true
  try {
    notesIndex.value = await $fetch<NotesIndex>('/notes/index.json')
  } catch {
    notesLoaded = false
  }
})
const openNote = (path: string) => {
  open.value = false
  return navigateTo(path)
}

const github = socials.find(s => s.label === 'GitHub')!
const linkedin = socials.find(s => s.label === 'LinkedIn')!

const groups = computed(() => [
  {
    id: 'modules',
    label: 'Modules',
    items: sections.map(s => ({
      label: s.label,
      suffix: 'mod',
      icon: 'i-tabler-hash',
      onSelect: () => go(s.id)
    }))
  },
  {
    id: 'projects',
    label: 'Projects',
    items: projects.map(p => ({
      label: p.name,
      suffix: 'struct',
      icon: 'i-tabler-box',
      onSelect: () => go('projects')
    }))
  },
  {
    id: 'notes',
    label: 'Notes',
    items: [
      { label: 'All notes', suffix: 'book', icon: 'i-tabler-notebook', onSelect: () => openNote('/notes') },
      ...notesIndex.value.notes.map(n => ({
        label: n.title,
        suffix: n.chapter,
        icon: 'i-tabler-file-text',
        onSelect: () => openNote(n.path)
      })),
      ...notesIndex.value.headings.map(h => ({
        label: h.title,
        suffix: h.note,
        icon: 'i-tabler-hash',
        onSelect: () => openNote(h.path)
      }))
    ]
  },
  {
    id: 'actions',
    label: 'Actions',
    items: [
      { label: 'Copy email address', suffix: 'fn', icon: 'i-tabler-copy', onSelect: () => { copy(profile.email); open.value = false } },
      { label: 'Open resume (PDF)', suffix: 'fn', icon: 'i-tabler-file-text', onSelect: () => openUrl(profile.resumeUrl) },
      { label: 'Open GitHub profile', suffix: 'fn', icon: github.icon, onSelect: () => openUrl(github.url) },
      { label: 'Open LinkedIn profile', suffix: 'fn', icon: linkedin.icon, onSelect: () => openUrl(linkedin.url) }
    ]
  }
])
</script>

<template>
  <UModal
    v-model:open="open"
    title="Jump to a section"
    description="Search sections, projects, notes and actions"
    :ui="{ content: 'bg-panel ring-line sm:max-w-xl', overlay: 'bg-ink/85' }"
  >
    <template #content>
      <UCommandPalette
        :groups="groups"
        placeholder="Jump to a section or note…"
        close
        class="h-96"
        :ui="{
          input: 'font-mono [&_input]:font-mono',
          label: 'text-xs font-semibold tracking-[0.06em] uppercase text-dim',
          itemTrailing: 'font-mono text-xs text-dim',
          itemLeadingIcon: 'text-dim'
        }"
        @update:open="open = $event"
      />
      <div class="flex gap-4 px-4 py-2.5 border-t border-line font-mono text-xs text-dim">
        <span>↑↓ move</span><span>↵ open</span><span>S or Ctrl+K</span>
      </div>
    </template>
  </UModal>
</template>
