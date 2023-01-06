<template>
  <q-dialog ref="dialogRef" :position="position" title="Modal" v-bind="attrs">
    <template v-for="slot in Object.keys(slots)" v-slot:[slot]>
      <slot :name="slot"></slot>
    </template>
  </q-dialog>
</template>

<script setup>
import { ref, useSlots, useAttrs } from 'vue'
import { useDialogPluginComponent } from 'quasar'

const { dialogRef } = useDialogPluginComponent()

const slots = useSlots()
const attrs = useAttrs()

const position = ref('right')

defineExpose({ dialogRef })
</script>
