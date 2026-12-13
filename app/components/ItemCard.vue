<script setup>
const props = defineProps({
  item: { type: Object, required: true }
})
</script>

<template>
  <article class="card">
    <NuxtLink :to="`/item/${props.item.idMeal}`">
      <img :src="props.item.strMealThumb" :alt="props.item.strMeal" />
      <h3>{{ props.item.strMeal }}</h3>
    </NuxtLink>

    <!-- Aquí cada pàgina hi posarà els seus botons (Fase 4) -->
    <div class="actions">
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped>
.card { border: 1px solid #ddd; border-radius: 8px; padding: 8px; }
.card img { width: 100%; border-radius: 6px; }
</style>