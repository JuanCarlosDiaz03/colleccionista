export default defineEventHandler(() => {
  return {
    message: 'Hola des del servidor de Nuxt!',
    date: new Date().toISOString()
  }
})