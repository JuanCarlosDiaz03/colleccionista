import { createCommunicationManager } from '~/services/communicationManager'

export function useCategories() {
  const api = createCommunicationManager()

  const categories = ref([])
  const items = ref([])
  const loading = ref(false)
  const error = ref(null)

  // Carrega totes les categories
  async function loadCategories() {
    loading.value = true
    error.value = null
    try {
      categories.value = await api.getCategories()
    } catch (e) {
      error.value = 'No s’han pogut carregar les categories'
    } finally {
      loading.value = false
    }
  }

  // Carrega les receptes d'una categoria
  async function loadItemsByCategory(category) {
    loading.value = true
    error.value = null
    try {
      items.value = await api.getItemsByCategory(category)
    } catch (e) {
      error.value = 'No s’han pogut carregar les receptes'
      items.value = []
    } finally {
      loading.value = false
    }
  }

  return { categories, items, loading, error, loadCategories, loadItemsByCategory }
}