const isCapacitor = process.env.CAPACITOR === 'true'
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const isStaticClient = isCapacitor || isGithubPages

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/eslint'],
  compatibilityDate: '2025-07-15',
  // Capacitor / GitHub Pages — только клиентский SPA (без Node API на хостинге).
  devtools: { enabled: !isStaticClient },
  ssr: !isStaticClient,
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || '',
    },
  },
  app: {
    // Capacitor: относительные пути. Pages: NUXT_APP_BASE_URL=/my_heap/
    baseURL: isCapacitor ? './' : process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'my_heap',
      htmlAttrs: { lang: 'ru' },
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=Figtree:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
  routeRules: {
    '/api/**': {
      cors: true,
    },
  },
  nitro: {
    esbuild: {
      options: {
        target: 'esnext',
      },
    },
  },
})
