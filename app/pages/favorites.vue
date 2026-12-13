<script setup>
useHead({ title: 'Favorits | Col·leccionista' })

const favoritesStore = useFavoritesStore()
</script>

<template>
  <h1>Els meus favorits</h1>

  <p v-if="favoritesStore.favorites.length === 0">
    Encara no tens cap favorit. <NuxtLink to="/search">Cerca receptes</NuxtLink>
  </p>

  <div v-else class="grid">
    <ItemCard
      v-for="meal in favoritesStore.favorites"
      :key="meal.idMeal"
      :item="meal"
    >
      <template #actions>
        <button @click="favoritesStore.removeFavorite(meal.idMeal)">🗑 Eliminar</button>
      </template>
    </ItemCard>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
</style>