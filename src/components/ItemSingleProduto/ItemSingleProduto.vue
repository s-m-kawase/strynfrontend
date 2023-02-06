<template>
  <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
    <div
    >
      <p class="text-paragraph-3 text-neutral-80">{{ dadosHeader.titulo }}</p>
      <span class="text-paragraph-4 text-neutral-75">Escolha até {{ dadosHeader.quantidade }} opções</span>
    </div>

    <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">{{ dadosHeader.obrigatoriedade }}</span>
    <q-icon
      size="1.5rem"
      name="svguse:/icons.svg#icon-check"
    ></q-icon>
  </div>
</template>

<script setup>
import { ref, defineProps } from 'vue'

const props = defineProps(['dadosHeader'])

</script>

<style lang="sass">
.list-header
  padding: .75rem 1.25rem
  display: flex
  gap: .75rem
  justify-content: space-between
  align-items: center

.tag
  padding: .25rem .5rem
</style>



