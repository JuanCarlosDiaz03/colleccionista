<script setup>
const route = useRoute()
const categoryName = route.params.name

useHead({ title: `${categoryName} | Col·leccionista` })

const { items, loading, error, loadItemsByCategory } = useCategories()
const favoritesStore = useFavoritesStore()

onMounted(() => {
  loadItemsByCategory(categoryName)
})
</script>

<template>
  <NuxtLink to="/">← Totes les categories</NuxtLink>
  <h1>Categoria: {{ categoryName }}</h1>

  <p v-if="loading">Carregant receptes...</p>
  <p v-else-if="error">{{ error }}</p>
  <p v-else-if="items.length === 0">Aquesta categoria no té receptes.</p>

  <div v-else class="grid">
    <ItemCard v-for="meal in items" :key="meal.idMeal" :item="meal">
      <template #actions>
        <button @click="favoritesStore.toggleFavorite(meal)">
          {{ favoritesStore.isFavorite(meal.idMeal) ? '★ Treure de favorits' : '☆ Afegir a favorits' }}
        </button>
      </template>
    </ItemCard>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
</style>