<template>
  <div class="flex items-center justify-between">
    <h1 class="text-title-3">{{ title }}</h1>
    <button type="button" class="cursor-pointer">
      <q-icon size="2.5rem" name="svguse:/icons.svg#icon-X"></q-icon>
    </button>
  </div>
</template>

<script setup>
defineProps({
  title: String,
})
</script>
