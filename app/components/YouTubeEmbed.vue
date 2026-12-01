<script setup lang="ts">
/**
 * Privacy-friendly YouTube embed: shows the thumbnail until clicked, then loads
 * the youtube-nocookie player, so a note page makes no YouTube requests by default.
 */
const props = defineProps<{ id: string, title: string }>()
const playing = ref(false)
const thumb = computed(() => `https://i.ytimg.com/vi/${props.id}/hqdefault.jpg`)
</script>

<template>
  <figure class="rounded-xl border border-line bg-ink-deep overflow-hidden">
    <div class="relative aspect-video">
      <iframe
        v-if="playing"
        class="absolute inset-0 size-full"
        :src="`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`"
        :title="`Video: ${title}`"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      />
      <button
        v-else
        type="button"
        class="group absolute inset-0 size-full cursor-pointer"
        :aria-label="`Play the video for ${title}`"
        @click="playing = true"
      >
        <img :src="thumb" alt="" loading="lazy" class="size-full object-cover opacity-80 group-hover:opacity-100 transition-opacity">
        <span class="absolute inset-0 flex items-center justify-center">
          <span class="flex items-center gap-2 rounded-lg bg-ink/90 border border-line px-4 py-2.5 font-mono text-sm text-stone-50 group-hover:border-accent-500/60 transition-colors">
            <UIcon name="i-tabler-player-play-filled" class="size-4 text-accent-400" />Watch the video
          </span>
        </span>
      </button>
    </div>
    <figcaption class="px-4 py-2.5 border-t border-line font-mono text-[13px] text-dim">
      Also on YouTube · loads from youtube-nocookie.com when played
    </figcaption>
  </figure>
</template>
