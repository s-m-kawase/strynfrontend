<template>
  <div class="list-header bg-neutral-10 border w-screen border-neutral-30">
    <div
    >
      <p class="text-paragraph-3 text-neutral-80">Escolha o ponto da carne</p>
      <span class="text-paragraph-4 text-neutral-75">Escolha até 10 opções</span>
    </div>

    <span class="tag text-paragraph-4 text-neutral-100 rounded-md bg-neutral-30 ml-auto">Obrigatório</span>
    <q-icon
      size="1.5rem"
      name="svguse:/icons.svg#icon-check"
    ></q-icon>
  </div>
</template>

<script setup>
import { ref, defineProps } from 'vue'

const props = defineProps(['teste'])

const listHeader = [
  {
    id: 1,
    header_title: 'Escolha o ponto da carne',
    option: 'Obrigatório'
  },
  {
    id: 2,
    header_title: 'Adicione acompanhamentos',
    option: 'Opcional'
  },
  {
    id: 3,
    header_title: 'Adicione Sobremesas ao pedido',
    option: 'Opcional'
  },
  {
    id: 4,
    header_title: 'Adicione bebidas ao pedido',
    option: 'Opcional'
  },
]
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



