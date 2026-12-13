<script setup>
useHead({ title: 'Cercar | Col·leccionista' })

const { query, results, loading, error, searched, search } = useSearch()
const favoritesStore = useFavoritesStore()
</script>

<template>
  <h1>Cercar receptes</h1>

  <SearchBar v-model="query" @search="search" />

  <p v-if="loading">Carregant...</p>
  <p v-else-if="error">{{ error }}</p>
  <p v-else-if="searched && results.length === 0">No s’han trobat resultats.</p>

    <div v-else class="grid">
    <ItemCard v-for="meal in results" :key="meal.idMeal" :item="meal">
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