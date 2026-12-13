<script setup>
const favoritesStore = useFavoritesStore()

onMounted(() => {
  favoritesStore.loadFromStorage()
})
</script>

<template>
  <div>
    <header>
      <nav>
        <NuxtLink to="/">Inici</NuxtLink>
        <NuxtLink to="/search">Cercar</NuxtLink>
        <NuxtLink to="/favorites">Favorits ({{ favoritesStore.count }})</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer>El col·leccionista digital</footer>
  </div>
</template>