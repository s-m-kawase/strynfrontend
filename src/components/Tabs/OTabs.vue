<template>
  <q-tabs
    v-bind="attrs"
    class="text-neutral-75 dark:text-white/90 h-40 text-paragraph-1 max-w-full o-tabs"
    dense
    active-color="primary-pure"
    :mobile-arrows="false"
    :outside-arrows="false"
    :narrow-indicator="false"
  >
    <template v-for="slot in Object.keys(slots)" v-slot:[slot]>
      <slot :name="slot"></slot>
    </template>
  </q-tabs>
</template>

<script>
export default { inheritAttrs: false }
</script>

<script setup>
import { useSlots, useAttrs } from 'vue'

const slots = useSlots()
const attrs = useAttrs()
</script>

<style lang="sass" scoped>
.o-tabs
  :deep(.q-tabs__content)
    overflow-x: auto
    scroll-snap-type: x proximity

  :deep(.q-tabs__arrow)
    display: none
</style>
