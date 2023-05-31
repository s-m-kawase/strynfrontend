<template>
  <div>
    <div class="p-20 flex justify-center flex-col items-center h-full">
      <q-icon size="96px" :name="`svguse:/icons.svg#${icon}`"></q-icon>
      <p
        class="text-neutral-100 text-paragraph-2 max-w-[150px] text-center mt-32"
      >
        {{ text }}
      </p>
    </div>
    <slot></slot>
  </div>
</template>

<script setup>
import OButton from 'src/components/Button/OButton.vue'
const props = defineProps({
  icon: {
    type: String,
    default: 'icon-circle-delete-cross',
  },
  text: {
    type: String,
    default: 'Não encontramos nenhum pedido com esse número',
  },
})
</script>

<style lang="sass" scoped></style>
