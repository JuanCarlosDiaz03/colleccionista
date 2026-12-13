export default defineNuxtConfig({
  compatibilityDate: '2025-07-15', // la tuya
  devtools: { enabled: true },

  modules: ['@pinia/nuxt'],

  imports: {
    dirs: ['stores']
  },

  runtimeConfig: {
    public: {
      apiBase: 'https://www.themealdb.com/api/json/v1/1'
    }
  }
})