<script setup>
useHead({ title: 'Inici | Col·leccionista' })

const { categories, loading, error, loadCategories } = useCategories()

onMounted(() => {
  loadCategories()
})

// dins del <script setup>
const { data: hello } = await useFetch('/api/hello')
</script>

<template>
  <h1>El col·leccionista digital</h1>

    <p v-if="hello">{{ hello.message }}</p>
  <p>Explora les receptes per categoria o fes servir el cercador.</p>

  <p v-if="loading">Carregant categories...</p>
  <p v-else-if="error">{{ error }}</p>

  <div v-else class="grid">
    <NuxtLink
      v-for="cat in categories"
      :key="cat.idCategory"
      :to="`/category/${cat.strCategory}`"
      class="category"
    >
      <img :src="cat.strCategoryThumb" :alt="cat.strCategory" />
      <span>{{ cat.strCategory }}</span>
    </NuxtLink>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; }
.category { display: flex; flex-direction: column; align-items: center; border: 1px solid #ddd; border-radius: 8px; padding: 8px; text-decoration: none; color: inherit; }
.category img { width: 100%; }
</style>