<template>
  <div class="flex flex-col h-full">
    <q-scroll-area style="height: 100%">
      <div class="complementos-container">
        <section>
          <div class="titulo-secao-modal">
            <h3 class="text-title-4 leading-6 text-neutral-100">
              Complementos
            </h3>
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
        </section>

        <section class="border-b border-neutral-30 mt-24">
          <h3 class="text-title-7 text-neutral-100">Selecione uma opção</h3>
          <div class="mt-16">
            <q-item tag="label" v-ripple class="flex-col px-0">
              <o-radio
                size="md"
                :val="false"
                label="Não, este item não tem complementos"
                :model-value="props.opcao"
                @update:model-value="(value) => emit('update:opcao', value)"
              ></o-radio>
            </q-item>
            <q-item tag="label" v-ripple class="flex-col px-0">
              <o-radio
                size="md"
                :val="true"
                :model-value="props.opcao"
                @update:model-value="(value) => emit('update:opcao', value)"
                label="Sim, este item tem complementos"
              ></o-radio>
            </q-item>
          </div>
        </section>
      </div>
    </q-scroll-area>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'
import OButton from 'src/components/Button/OButton.vue'
import ORadio from 'src/components/Radio/ORadio.vue'
import { useCardapioStore } from 'src/stores/cardapio/cardapio.store'
const { clearComplementos, clearGpComplemento } = useCardapioStore()
const openComplementoCreateModal = inject('openComplementoCreateModal')

const props = defineProps({
  opcao: {
    type: Boolean,
    default: false,
  },
})
console.log('OPÇÃO', props.opcao)
const emit = defineEmits(['update:opcao'])
</script>

<style lang="sass" scoped>

body.desktop
  .q-hoverable:hover
    > .q-focus-helper
        background: transparent !important
.complementos-container
  padding: 2rem 1.5rem 1.5rem 1.5rem
  .titulo-secao-modal
    h3
      font-weight: 300
    p
      font-weight: 300
</style>
