<script setup lang="ts">
import { profile } from '~/data/portfolio'

useByMo()

const title = `${profile.name} — ${profile.role}`
const siteUrl = profile.website
const ogImage = new URL('/og-image.png', siteUrl).href

useSeoMeta({
  title,
  description: profile.summary,
  ogTitle: title,
  ogDescription: profile.summary,
  ogType: 'website',
  ogUrl: siteUrl,
  ogSiteName: profile.name,
  ogImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  ogImageAlt: title,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: profile.summary,
  twitterImage: ogImage,
  twitterImageAlt: title
})

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  // First-visit cargo build intro; runs before paint, see app/utils/build-intro.ts
  script: [{ key: 'build-intro', innerHTML: buildIntroScript, tagPosition: 'bodyOpen' }]
})
</script>

<template>
  <UApp>
    <SiteNav />
    <NuxtPage />
    <SiteFooter />
    <JumpPalette />
    <FerrisEgg />
  </UApp>
</template>
