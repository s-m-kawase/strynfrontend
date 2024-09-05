<template>
  <q-pagination v-bind="attrs" />
</template>

<script>
export default { inheritAttrs: false }
</script>

<script setup>
import { useSlots, useAttrs, watch, ref } from 'vue'
import { useQuasar } from 'quasar'

const slots = useSlots()
const attrs = useAttrs()
const $q = useQuasar()
</script>

<style lang="scss" scoped></style>
