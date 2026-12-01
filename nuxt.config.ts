// https://nuxt.com/docs/api/configuration/nuxt-config
import rustCopper from './shiki-rust-copper'

export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/content', '@nuxtjs/google-fonts', '@vueuse/nuxt', 'nuxt-og-image'],

  site: { url: 'https://mohammedwisam.is-a.dev', name: 'Mohammed Wisam' },

  // Per-note link preview images, rendered to PNG at build time (every note is prerendered).
  ogImage: {
    zeroRuntime: true,
    defaults: { width: 1200, height: 630 }
  },
  // Prerender every page at build time so crawlers and link previews get real HTML + meta tags.
  // Crawling from / and /notes picks up each note; the feeds are not linked from a page, so they are listed.
  nitro: {
    prerender: {
      routes: ['/', '/notes', '/notes/rss.xml', '/notes/index.json', '/sitemap.xml'],
      crawlLinks: true
    }
  },

  // Nuxt Studio: a visual editor for content/notes, only in `bun run dev`. It saves straight to the
  // Markdown files on disk; commit and push as usual. (Editing on the live site would need server
  // rendering instead of the static build.)
  $development: {
    modules: ['nuxt-studio'],
    studio: {
      repository: { provider: 'github', owner: 'redcodemohammed', repo: 'mohammed-wisam', branch: 'main' }
    }
  },

  content: {
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 3 },
        highlight: {
          // a theme object (not a name) so the notes use the site's own syntax colours
          theme: { default: rustCopper },
          langs: ['rust', 'toml', 'ts', 'js', 'json', 'bash', 'shell', 'sql', 'yaml', 'dockerfile', 'vue', 'diff', 'proto', 'http']
        }
      }
    },
    // Use Node's built-in SQLite (Node 22.5+) at build time, so no native module has to compile on the host.
    experimental: { sqliteConnector: 'native' }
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
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/icon-512.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
      ]
    }
  },

  compatibilityDate: '2025-07-15'
})
