export default defineAppConfig({
  ui: {
    colors: {
      primary: 'accent',
      neutral: 'stone'
    },
    // Use the bundled Tabler set for Nuxt UI's own icons, so nothing is fetched from the Iconify API at runtime.
    icons: {
      arrowLeft: 'i-tabler-arrow-left',
      arrowRight: 'i-tabler-arrow-right',
      check: 'i-tabler-check',
      chevronDown: 'i-tabler-chevron-down',
      chevronLeft: 'i-tabler-chevron-left',
      chevronRight: 'i-tabler-chevron-right',
      close: 'i-tabler-x',
      loading: 'i-tabler-loader-2',
      search: 'i-tabler-search'
    }
  }
})
