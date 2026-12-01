// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxtjs/google-fonts', '@vueuse/nuxt'],
  // Prerender the single page at build time so crawlers and link previews get real HTML + meta tags.
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: false
    }
  },
  css: ['~/assets/css/main.css', '~/assets/fonts/fonts.css'],

  // Bundle the icons the site uses so the static build never depends on the Iconify API at runtime.
  icon: {
    clientBundle: {
      // also scan .ts so icons referenced in app/data/portfolio.ts are included
      scan: { globInclude: ['app/**/*.{vue,ts}'] }
    }
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark'
  },

  googleFonts: {
    families: {
      'Fira Sans': [400, 500, 600, 700],
      'Fira Code': [400, 500, 700],
      'Source Serif 4': [400, 600]
    },
    download: true,
    outputDir: 'app/assets/fonts',
    fontsDir: '',
    stylePath: 'fonts.css'
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon-512.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },

  compatibilityDate: '2025-07-15'
})
