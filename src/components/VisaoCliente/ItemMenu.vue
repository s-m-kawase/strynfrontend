<template>
  <q-route-tab :name="name" class="menu-item font-thin p-8">
    <q-icon size="1.5rem" :name="icon"></q-icon>
    <p class="text-paragraph-4 text-neutral-80">{{ title }}</p>
  </q-route-tab>
</template>

<script setup>
const props = defineProps({
  id: [Number, String],
  title: String,
  name: String,
  icon: String,
})
</script>

<style lang="scss" scoped></style>
