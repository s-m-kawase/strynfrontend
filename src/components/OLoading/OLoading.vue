<template>
  <q-inner-loading :showing="showing">
    <q-spinner color="primary" size="5rem" :thickness="3" />
  </q-inner-loading>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  showing: { required: true },
})

</script>
