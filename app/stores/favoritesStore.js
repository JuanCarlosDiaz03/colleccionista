import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {

  // Array reactiu amb les receptes favorites
  const favorites = ref([])

  // Nombre de favorits (per mostrar-lo al menú)
  const count = computed(() => favorites.value.length)

  // Comprova si una recepta ja és favorita
  function isFavorite(id) {
    for (var i = 0; i < favorites.value.length; i++) {
      if (favorites.value[i].idMeal === id) {
        return true
      }
    }
    return false
  }

  // Afegeix una recepta evitant duplicats
  function addFavorite(item) {
    if (!isFavorite(item.idMeal)) {
      favorites.value.push(item)
    }
  }

  // Elimina una recepta pel seu identificador
  function removeFavorite(id) {
    var result = []
    for (var i = 0; i < favorites.value.length; i++) {
      if (favorites.value[i].idMeal !== id) {
        result.push(favorites.value[i])
      }
    }
    favorites.value = result
  }

  // Afegeix o treu segons l'estat actual
  function toggleFavorite(item) {
    if (isFavorite(item.idMeal)) {
      removeFavorite(item.idMeal)
    } else {
      addFavorite(item)
    }
  }

  // --- Ampliació: localStorage (només existeix al navegador) ---
  function loadFromStorage() {
    const saved = localStorage.getItem('favorites')
    if (saved) {
      favorites.value = JSON.parse(saved)
    }
    // A partir d'ara, cada canvi es desa automàticament
    watch(favorites, (value) => {
      localStorage.setItem('favorites', JSON.stringify(value))
    }, { deep: true })
  }

  return {
    favorites,
    count,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    loadFromStorage
  }
})