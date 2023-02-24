<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
      <div class="complementos-container">
        <div class="titulo-secao-modal">
          <h3 class="text-title-4 leading-6 text-neutral-100">Complementos</h3>
          <p class="text-paragraph-2 text-neutral-75">
            Seu item tem complementos pra ficar ainda mais gostoso? Indique
            aqui.
          </p>
        </div>
        <div class="mt-12">
          <o-button
            secondary
            size="lg"
            @click="
              () => {
                clearComplementos()
                clearGpComplemento()
                openComplementoCreateModal()
              }
            "
            >Novo grupo de complementos</o-button
          >
        </div>
      </div>
      <!-- <div class="mt-12">
        <o-button
          secondary
          size="lg"
          @click="
            () => {
              clearComplementos()
              clearGpComplemento()
              openComplementoCreateModal()
            }
          "
          >Novo grupo de complementos</o-button
        >
      </div> -->
    </q-scroll-area>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
const openComplementoCreateModal = inject('openComplementoCreateModal')
const { clearComplementos, clearGpComplemento } = useCardapioStore()

// const props = defineProps({
//   opcao: {
//     type: String,
//   },
// })
// const emit = defineEmits(['update:opcao'])
</script>

<style lang="sass">
.complementos-container
  padding: 2rem 1.5rem 1.5rem 1.5rem
  .titulo-secao-modal
    h3
      font-weight: 300
    p
      font-weight: 300
</style>
