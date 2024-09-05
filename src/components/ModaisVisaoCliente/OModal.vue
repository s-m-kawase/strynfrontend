<template>
  <q-dialog ref="dialogRef" :position="position" v-bind="attrs">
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
const title = ''

defineExpose({ dialogRef, title })
</script>

<style lang="sass">
.q-dialog__inner
  padding: 0 !important

.modal-content
  max-width: 850px
  width: 55vw
  height: 100%
  border-radius: none
  max-height: 100vh !important
  padding-left: 0
  padding-right: 0
  display: flex
  flex-direction: column
  flex-wrap: nowrap



.header-modal
  display: flex
  align-items: center
  justify-content: space-between
</style>
