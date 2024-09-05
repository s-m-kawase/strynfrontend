<template>
  <OCard class="min-h-[15rem]">
    <h3 class="text-neutral-100 !font-light text-title-4">{{ title }}</h3>
    <slot></slot>
  </OCard>
</template>
<script setup>

import OCard from 'src/components/Card/BaseCard.vue'
const props = defineProps({
  title: String,
})
</script>
