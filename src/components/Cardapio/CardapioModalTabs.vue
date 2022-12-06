<template>
  <q-tabs
    v-model="tab"
    class="text-neutral-100 dark:text-white/90 h-40 text-paragraph-1 w-max"
    dense
    active-color="primary-pure"
  >
    <q-tab name="detalhes" label="Detalhes"></q-tab>
    <q-tab name="complementos" label="Complementos"></q-tab>
  </q-tabs>
</template>

<script setup>
import { ref } from 'vue'
const tab = ref('detalhes')
</script>
