<script setup lang="ts">
const egg = useFerrisEgg()
const closeBtn = ref<HTMLButtonElement | null>(null)

watch(egg, async (on) => {
  if (!on) return
  await nextTick()
  closeBtn.value?.focus()
})

defineShortcuts({ escape: { usingInput: true, handler: () => (egg.value = false) } })
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="opacity-0 translate-y-6"
    leave-active-class="transition duration-200"
    leave-to-class="opacity-0 translate-y-2"
  >
    <div
      v-if="egg"
      role="status"
      class="fixed z-[60] right-4 bottom-4 sm:right-8 sm:bottom-8 w-[min(420px,calc(100vw-2rem))] rounded-2xl border border-line bg-panel px-5 pb-5 pt-10"
    >
      <FerrisImg class="absolute -top-14 left-5 w-28" alt="Ferris the crab" />
      <div class="font-mono text-[13px] text-dim">#[easter_egg]</div>
      <p class="mt-2 text-lg leading-normal text-stone-50">
        This site was developed by Mohammed Wisam &lt;3, aka <span class="text-accent-300">@redcodemohammed</span>
      </p>
      <div class="flex justify-end mt-3">
        <button
          ref="closeBtn"
          type="button"
          class="h-10 px-3.5 rounded-lg border border-line font-mono text-[13px] text-muted hover:text-stone-50 hover:border-stone-500 transition-colors cursor-pointer"
          @click="egg = false"
        >drop(ferris)</button>
      </div>
    </div>
  </Transition>
</template>
