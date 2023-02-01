<template>
  <OCard>
    <h3 class="text-neutral-100 !font-light text-title-4">{{ title }}</h3>
    <slot></slot>
  </OCard>
</template>
<script setup>
import { defineProps } from 'vue'
import OCard from 'src/components/Card/BaseCard.vue'
const props = defineProps({
  title: String,
})
</script>
