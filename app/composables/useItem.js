import { createCommunicationManager } from '~/services/communicationManager'

export function useItem(id) {
  const api = createCommunicationManager()

  // useAsyncData executa la petició al servidor (SSR) i passa les dades al navegador
  const { data: item, status, error, refresh } = useAsyncData(
    `item-${id}`,               // clau única per a aquestes dades
    () => api.getItemById(id)   // fem servir el nostre servei amb Axios
  )

  const loading = computed(() => status.value === 'pending')

  // TheMealDB guarda els ingredients en 20 camps separats: els agrupem en un array
  const ingredients = computed(() => {
    if (!item.value) return []
    const list = []
    for (let i = 1; i <= 20; i++) {
      const name = item.value[`strIngredient${i}`]
      const measure = item.value[`strMeasure${i}`]
      if (name && name.trim()) {
        list.push({ name: name.trim(), measure: measure ? measure.trim() : '' })
      }
    }
    return list
  })

  return { item, loading, error, refresh, ingredients }
}