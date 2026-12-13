<script setup>
const route = useRoute()
const id = route.params.id

const { item, loading, error, refresh, ingredients } = useItem(id)
const favoritesStore = useFavoritesStore()

// Títol i descripció dinàmics (funcions perquè s'actualitzin quan arribin les dades)
useSeoMeta({
  title: () => item.value ? `${item.value.strMeal} | Col·leccionista` : 'Recepta | Col·leccionista',
  description: () => item.value?.strInstructions?.slice(0, 150) ?? 'Detall de la recepta'
})
</script>

<template>
  <NuxtLink to="/search">← Tornar</NuxtLink>

  <!-- 1. Carregant -->
  <p v-if="loading">Carregant recepta...</p>

  <!-- 2. Error de comunicació -->
  <div v-else-if="error">
    <p>No s’ha pogut carregar la recepta.</p>
    <button @click="refresh()">Tornar-ho a provar</button>
  </div>

  <!-- 3. Element inexistent -->
  <div v-else-if="!item">
    <h1>Recepta no trobada</h1>
    <p>No existeix cap recepta amb l’identificador {{ id }}.</p>
  </div>

  <!-- 4. Detall -->
  <article v-else class="detail">
    <img :src="item.strMealThumb" :alt="item.strMeal" />

    <div>
      <h1>{{ item.strMeal }}</h1>

      <p>
        <strong>Categoria:</strong>
        <NuxtLink :to="`/category/${item.strCategory}`">{{ item.strCategory }}</NuxtLink>
      </p>
      <p><strong>Origen:</strong> {{ item.strArea }}</p>
      <p v-if="item.strTags"><strong>Etiquetes:</strong> {{ item.strTags }}</p>

      <button @click="favoritesStore.toggleFavorite(item)">
        {{ favoritesStore.isFavorite(item.idMeal) ? '★ Treure de favorits' : '☆ Afegir a favorits' }}
      </button>

      <h2>Ingredients</h2>
      <ul>
        <li v-for="ing in ingredients" :key="ing.name">
          {{ ing.measure }} {{ ing.name }}
        </li>
      </ul>

      <h2>Instruccions</h2>
      <p class="instructions">{{ item.strInstructions }}</p>

      <a v-if="item.strYoutube" :href="item.strYoutube" target="_blank">Veure el vídeo a YouTube</a>
    </div>
  </article>
</template>

<style scoped>
.detail { display: grid; grid-template-columns: 1fr 2fr; gap: 24px; margin-top: 16px; }
.detail img { width: 100%; border-radius: 8px; }
.instructions { white-space: pre-line; }
@media (max-width: 700px) { .detail { grid-template-columns: 1fr; } }
</style>