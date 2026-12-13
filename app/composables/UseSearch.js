import { createCommunicationManager } from '~/services/communicationManager'

export function useSearch() {
  const api = createCommunicationManager()

  // Estat reactiu
  const query = ref('')
  const results = ref([])
  const loading = ref(false)
  const error = ref(null)
  const searched = ref(false)

  // Executa la cerca
  async function search() {
    if (!query.value.trim()) return   // no cercar si el text està buit

    loading.value = true
    error.value = null
    try {
      results.value = await api.searchItems(query.value.trim())
    } catch (e) {
      error.value = 'No s’ha pogut connectar amb l’API'
      results.value = []
    } finally {
      loading.value = false
      searched.value = true
    }
  }

  return { query, results, loading, error, searched, search }
}