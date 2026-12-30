// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/themes.css', '~/assets/css/chat.css'],
  // Other addresses people and feed readers try.
  routeRules: {
    '/rss': { redirect: '/rss.xml' },
    '/feed': { redirect: '/rss.xml' },
    '/feed.xml': { redirect: '/rss.xml' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      // Keep the themes' own colours: no automatic dark mode from the browser or Dark Reader.
      meta: [
        { name: 'color-scheme', content: 'only light' },
        { name: 'darkreader-lock', content: 'true' },
      ],
    },
  },
})
