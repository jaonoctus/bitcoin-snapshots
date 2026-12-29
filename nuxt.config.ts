// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css', '~/assets/css/themes.css'],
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
    },
  },
})
