<template>
  <q-dialog
    transition-show="slide-left"
    transition-hide="slide-right"
    transition-duration="250"
    ref="dialogRef"
    :seamless="true"
  >
    <q-layout view="hHh lpr lFf" class="w-full h-screen bg-white">
      <o-radio
        size="sm"
        val="3"
        label="Mesa 01"
        :model-value="mesaSelecionada"
        @update:model-value="(value) => emit('update:mesa_selecionada', value)"
      ></o-radio>
    </q-layout>
  </q-dialog>
</template>

<script setup>
import { ref } from 'vue'
import ORadio from 'src/components/Radio/ORadio.vue'

const dialogRef = ref(Element)

defineExpose({
  dialogRef,
})

const props = defineProps({
  /**
   *  Estado que vem do composable
   */
  state: { type: Object, required: true },
  open: { type: Function, required: true },
  close: { type: Function, required: true },
})

console.log(props.state)
const emit = defineEmits(['update:mesa_selecionada'])
</script>

<style lang="scss" scoped></style>
