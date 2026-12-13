<script setup>
const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Cerca una recepta...' }
})

const emit = defineEmits(['update:modelValue', 'search'])

function onInput(event) {
  emit('update:modelValue', event.target.value)
}

function onSubmit() {
  emit('search')
}
</script>

<template>
  <form class="search-bar" @submit.prevent="onSubmit">
    <input
      :value="props.modelValue"
      :placeholder="props.placeholder"
      @input="onInput"
    />
    <button type="submit">Cercar</button>
  </form>
</template>

<style scoped>
.search-bar { display: flex; gap: 8px; margin-bottom: 16px; }
.search-bar input { flex: 1; padding: 8px; }
</style>